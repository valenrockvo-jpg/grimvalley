// Grimvalley para Windows: abre el juego en una ventana propia (WebView2),
// lo sirve desde 127.0.0.1 con puerto fijo para que las partidas no se pierdan,
// guarda copias de las partidas en disco y baja versiones nuevas del juego solo.
package main

import (
	"crypto/sha256"
	"embed"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

//go:embed juego/grimvalley.html
var juegoIncluido []byte

//go:embed juego/version.json
var versionIncluida []byte

// Portada: la pantalla de entrada que se ve mientras carga el juego.
//
//go:embed portada
var portadaFS embed.FS

// Se fija al compilar: -ldflags "-X main.urlActualizacion=https://.../version.json"
var urlActualizacion = ""

const puerto = "47317" // fijo: si cambia, el navegador ve otro sitio y no encuentra las partidas

type infoVersion struct {
	Build   int    `json:"build"`
	Version string `json:"version"`
	URL     string `json:"url"`
	SHA256  string `json:"sha256"`
	Notas   string `json:"notas"`
	// La app también se puede actualizar a sí misma.
	App       int    `json:"app"`
	AppURL    string `json:"app_url"`
	AppSHA256 string `json:"app_sha256"`
}

// Versión del lanzador (.exe). Sube cuando cambia el código en Go.
const versionApp = 3

var (
	dirDatos  string
	mu        sync.RWMutex
	juegoHTML []byte
	actual    infoVersion
)

// prepararDatos crea las carpetas y carga el juego.
func prepararDatos() {
	base := os.Getenv("LOCALAPPDATA")
	if v := os.Getenv("GRIMVALLEY_DATOS"); v != "" {
		base = v
	} else if base == "" {
		base, _ = os.UserConfigDir()
	}
	dirDatos = filepath.Join(base, "Grimvalley")
	for _, d := range []string{"juego", "respaldos", "navegador"} {
		os.MkdirAll(filepath.Join(dirDatos, d), 0o755)
	}
	if f, err := os.OpenFile(filepath.Join(dirDatos, "registro.txt"), os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644); err == nil {
		log.SetOutput(f)
	}
	log.Println("---- inicio")
	cargarJuego()
}

// cargarJuego usa la versión descargada si es más nueva que la incluida en el .exe.
func cargarJuego() {
	json.Unmarshal(versionIncluida, &actual)
	juegoHTML = juegoIncluido
	var desc infoVersion
	b, err1 := os.ReadFile(filepath.Join(dirDatos, "juego", "version.json"))
	h, err2 := os.ReadFile(filepath.Join(dirDatos, "juego", "grimvalley.html"))
	if err1 == nil && err2 == nil && json.Unmarshal(b, &desc) == nil && desc.Build > actual.Build && juegoValido(h) {
		juegoHTML, actual = h, desc
	}
	log.Printf("jugando build %d (%s)", actual.Build, actual.Version)
}

func juegoValido(h []byte) bool {
	return len(h) > 100000 && strings.Contains(string(h), "GV_VERSION") && strings.Contains(string(h), "</html>")
}

func rutas() http.Handler {
	m := http.NewServeMux()
	m.HandleFunc("/portada", func(w http.ResponseWriter, r *http.Request) {
		b, _ := portadaFS.ReadFile("portada/index.html")
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Write(b)
	})
	m.Handle("/portada/", http.FileServer(http.FS(portadaFS)))
	m.HandleFunc("/__version", func(w http.ResponseWriter, r *http.Request) {
		mu.RLock()
		v := actual
		mu.RUnlock()
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]interface{}{"version": v.Version, "build": v.Build, "app": versionApp})
	})
	m.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" && r.URL.Path != "/index.html" {
			http.NotFound(w, r)
			return
		}
		mu.RLock()
		h := juegoHTML
		mu.RUnlock()
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		w.Write(h)
	})
	// Copia de las partidas que manda la página.
	m.HandleFunc("/__respaldo", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodPost {
			guardarRespaldo(w, r)
			return
		}
		ultimo := ultimoRespaldo()
		if ultimo == "" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Header().Set("Cache-Control", "no-store")
		http.ServeFile(w, r, ultimo)
	})
	m.HandleFunc("/__cfg", func(w http.ResponseWriter, r *http.Request) {
		var c config
		if r.Method != http.MethodPost || r.Header.Get("X-Grimvalley") != "1" || json.NewDecoder(io.LimitReader(r.Body, 4096)).Decode(&c) != nil {
			http.Error(w, "no", http.StatusBadRequest)
			return
		}
		b, _ := json.Marshal(c)
		escribirSeguro(filepath.Join(dirDatos, "config.json"), b)
		w.WriteHeader(http.StatusNoContent)
	})
	return m
}

// config son ajustes que el lanzador aplica al abrir (los elige el jugador dentro del juego).
type config struct {
	Ilimitado bool `json:"ilimitado"` // FPS sin sincronía vertical
}

func leerConfig() (c config) {
	b, err := os.ReadFile(filepath.Join(dirDatos, "config.json"))
	if err == nil {
		json.Unmarshal(b, &c)
	}
	return
}

var ultimoGuardado string

func guardarRespaldo(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("X-Grimvalley") != "1" {
		http.Error(w, "no", http.StatusForbidden)
		return
	}
	b, err := io.ReadAll(io.LimitReader(r.Body, 20<<20))
	var datos map[string]string
	if err != nil || json.Unmarshal(b, &datos) != nil || len(datos) == 0 {
		http.Error(w, "datos malos", http.StatusBadRequest)
		return
	}
	suma := fmt.Sprintf("%x", sha256.Sum256(b))
	mu.Lock()
	defer mu.Unlock()
	if suma == ultimoGuardado {
		w.WriteHeader(http.StatusNoContent)
		return
	}
	dir := filepath.Join(dirDatos, "respaldos")
	nombre := filepath.Join(dir, "partidas-"+time.Now().Format("2006-01-02_15-04-05")+".json")
	if err := escribirSeguro(nombre, b); err != nil {
		log.Println("respaldo:", err)
		http.Error(w, "no se pudo", 500)
		return
	}
	ultimoGuardado = suma
	// Se quedan los 20 más nuevos.
	viejos, _ := filepath.Glob(filepath.Join(dir, "partidas-*.json"))
	sort.Strings(viejos)
	for len(viejos) > 20 {
		os.Remove(viejos[0])
		viejos = viejos[1:]
	}
	w.WriteHeader(http.StatusNoContent)
}

func ultimoRespaldo() string {
	l, _ := filepath.Glob(filepath.Join(dirDatos, "respaldos", "partidas-*.json"))
	if len(l) == 0 {
		return ""
	}
	sort.Strings(l)
	return l[len(l)-1]
}

// escribirSeguro escribe a un archivo temporal y luego lo renombra, para no dejar archivos a medias.
func escribirSeguro(ruta string, b []byte) error {
	tmp := ruta + ".tmp"
	if err := os.WriteFile(tmp, b, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, ruta)
}

func buscarActualizacion(avisar func(string)) {
	if urlActualizacion == "" {
		return
	}
	time.Sleep(5 * time.Second)
	cli := &http.Client{Timeout: 2 * time.Minute}
	actualizarApp(cli)
	nueva, err := bajarVersion(cli)
	if err != nil {
		log.Println("actualización:", err)
		return
	}
	if nueva == nil {
		return
	}
	avisar("Se descargó Grimvalley " + nueva.Version + ". Cierra y vuelve a abrir el juego para usarla. Tus partidas no se tocan.")
}

func bajarVersion(cli *http.Client) (*infoVersion, error) {
	resp, err := cli.Get(urlActualizacion + "?t=" + fmt.Sprint(time.Now().Unix()))
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return nil, fmt.Errorf("version.json: %s", resp.Status)
	}
	var v infoVersion
	if err := json.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&v); err != nil {
		return nil, err
	}
	if v.Build <= actual.Build {
		return nil, nil
	}
	url := v.URL
	if url == "" {
		url = urlActualizacion[:strings.LastIndex(urlActualizacion, "/")+1] + "grimvalley.html"
	}
	r2, err := cli.Get(url + "?t=" + fmt.Sprint(v.Build))
	if err != nil {
		return nil, err
	}
	defer r2.Body.Close()
	if r2.StatusCode != 200 {
		return nil, fmt.Errorf("juego: %s", r2.Status)
	}
	h, err := io.ReadAll(io.LimitReader(r2.Body, 100<<20))
	if err != nil {
		return nil, err
	}
	if v.SHA256 != "" {
		s := sha256.Sum256(h)
		if !strings.EqualFold(hex.EncodeToString(s[:]), v.SHA256) {
			return nil, errors.New("el archivo bajado no coincide (sha256); no se usa")
		}
	}
	if !juegoValido(h) {
		return nil, errors.New("el archivo bajado no parece el juego; no se usa")
	}
	dir := filepath.Join(dirDatos, "juego")
	// Guarda la versión anterior por si la nueva sale mal.
	if old, err := os.ReadFile(filepath.Join(dir, "grimvalley.html")); err == nil {
		escribirSeguro(filepath.Join(dir, "anterior.html"), old)
	}
	if err := escribirSeguro(filepath.Join(dir, "grimvalley.html"), h); err != nil {
		return nil, err
	}
	vb, _ := json.Marshal(v)
	if err := escribirSeguro(filepath.Join(dir, "version.json"), vb); err != nil {
		return nil, err
	}
	log.Printf("descargado build %d (%s)", v.Build, v.Version)
	return &v, nil
}

// scriptRespaldo corre en la página antes que el juego.
// 1) Si el almacenamiento del navegador está vacío y hay una copia en disco, la restaura.
// 2) Cada minuto, al ocultar o cerrar, manda una copia de las partidas a disco.
const scriptRespaldo = `(function(){
if(location.hostname!=='127.0.0.1')return;
window.__gvApp=1;
var PFX='dreamtown-';
function claves(){var o={},n=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(PFX)===0){o[k]=localStorage.getItem(k);n++}}}catch(e){}return n?o:null}
try{if(!claves()){var x=new XMLHttpRequest();x.open('GET','/__respaldo',false);x.send();
 if(x.status===200){var d=JSON.parse(x.responseText),n=0;for(var k in d){if(k.indexOf(PFX)===0){localStorage.setItem(k,d[k]);n++}}if(n)window.__gvRestaurado=n}}}catch(e){}
function cfg(){try{var gx=(JSON.parse(localStorage.getItem('grim-opt'))||{}).gx||{},u=gx.fps==='u';if(u===window.__gvU)return;window.__gvU=u;fetch('/__cfg',{method:'POST',body:JSON.stringify({ilimitado:u}),keepalive:true,headers:{'X-Grimvalley':'1'}})}catch(e){}}
setInterval(cfg,3000);
function enviar(fin){cfg();var o=claves();if(!o)return;var b=JSON.stringify(o);
 try{if(fin){fetch('/__respaldo',{method:'POST',body:b,keepalive:b.length<60000,headers:{'X-Grimvalley':'1'}});return}
 var x=new XMLHttpRequest();x.open('POST','/__respaldo',true);x.setRequestHeader('X-Grimvalley','1');x.send(b)}catch(e){}}
setInterval(function(){enviar(false)},60000);
addEventListener('pagehide',function(){setTimeout(function(){enviar(true)},0)});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')setTimeout(function(){enviar(true)},0)});
window.__gvAvisoApp=function(t){try{var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#1b1622;color:#e8dcc0;border:2px solid #8a6d3b;padding:10px 16px;font:14px monospace;max-width:80%;text-align:center;cursor:pointer';d.onclick=function(){d.remove()};document.body.appendChild(d);setTimeout(function(){d.remove()},15000)}catch(e){}};
addEventListener('load',function(){setTimeout(function(){enviar(false)},5000);if(window.__gvRestaurado)window.__gvAvisoApp('Se recuperaron tus partidas desde la copia de respaldo ('+window.__gvRestaurado+' datos).')});
})();`

// actualizarApp baja un .exe nuevo si version.json trae uno más nuevo y lo deja
// en lugar del actual (Windows deja renombrar un .exe que está abierto).
// Se usa la próxima vez que se abra el juego.
func actualizarApp(cli *http.Client) {
	exe, err := os.Executable()
	if err != nil {
		return
	}
	os.Remove(exe + ".viejo")
	resp, err := cli.Get(urlActualizacion + "?a=" + fmt.Sprint(time.Now().Unix()))
	if err != nil {
		return
	}
	var v infoVersion
	err = json.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&v)
	resp.Body.Close()
	if err != nil || v.App <= versionApp || v.AppURL == "" || v.AppSHA256 == "" {
		return
	}
	r2, err := cli.Get(v.AppURL)
	if err != nil {
		log.Println("app:", err)
		return
	}
	defer r2.Body.Close()
	b, err := io.ReadAll(io.LimitReader(r2.Body, 200<<20))
	s := sha256.Sum256(b)
	if err != nil || r2.StatusCode != 200 || !strings.EqualFold(hex.EncodeToString(s[:]), v.AppSHA256) || len(b) < 1<<20 || string(b[:2]) != "MZ" {
		log.Println("app: descarga mala, no se usa")
		return
	}
	nuevo := exe + ".nuevo"
	if err := os.WriteFile(nuevo, b, 0o755); err != nil {
		log.Println("app:", err)
		return
	}
	if err := os.Rename(exe, exe+".viejo"); err != nil {
		log.Println("app:", err)
		os.Remove(nuevo)
		return
	}
	if err := os.Rename(nuevo, exe); err != nil {
		os.Rename(exe+".viejo", exe)
		log.Println("app:", err)
		return
	}
	log.Printf("app actualizada a la versión %d (se usa al reabrir)", v.App)
}
