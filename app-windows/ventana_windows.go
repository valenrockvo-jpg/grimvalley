package main

import (
	"encoding/json"
	"log"
	"net"
	"net/http"
	"os"
	"path/filepath"

	webview2 "github.com/jchv/go-webview2"
	"golang.org/x/sys/windows"
)

func main() {
	prepararDatos()

	ln, err := net.Listen("tcp", "127.0.0.1:"+puerto)
	if err != nil {
		aviso("Grimvalley ya está abierto, o el puerto " + puerto + " está ocupado por otro programa.\n\nCierra la otra ventana de Grimvalley y vuelve a intentarlo.")
		return
	}
	go http.Serve(ln, rutas())
	if leerConfig().Ilimitado {
		os.Setenv("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", "--disable-gpu-vsync --disable-frame-rate-limit")
		log.Println("FPS ilimitados (sin vsync)")
	}

	w := webview2.NewWithOptions(webview2.WebViewOptions{
		DataPath:  filepath.Join(dirDatos, "navegador"),
		AutoFocus: true,
		WindowOptions: webview2.WindowOptions{
			Title: "Grimvalley", Width: 1280, Height: 800, Center: true, IconId: 1,
		},
	})
	if w == nil {
		aviso("No se pudo abrir la ventana del juego.\n\nFalta \"Microsoft Edge WebView2 Runtime\". Descárgalo gratis de:\nhttps://go.microsoft.com/fwlink/p/?LinkId=2124703\n\ny vuelve a abrir Grimvalley.")
		return
	}
	defer w.Destroy()
	w.SetTitle("Grimvalley " + actual.Version)
	w.Init(scriptRespaldo)
	w.Navigate("http://127.0.0.1:" + puerto + "/portada")
	go buscarActualizacion(func(t string) {
		msg, _ := json.Marshal(t)
		w.Dispatch(func() { w.Eval("window.__gvAvisoApp&&window.__gvAvisoApp(" + string(msg) + ")") })
	})
	w.Run()
	log.Println("---- cierre")
}

func aviso(texto string) {
	t, _ := windows.UTF16PtrFromString(texto)
	c, _ := windows.UTF16PtrFromString("Grimvalley")
	windows.MessageBox(0, t, c, windows.MB_OK|windows.MB_ICONWARNING)
}
