//go:build !windows

package main

import (
	"fmt"
	"log"
	"net/http"
)

// Solo para probar en Linux/Mac: sirve el juego igual que la app, sin ventana.
func main() {
	prepararDatos()
	go buscarActualizacion(func(t string) { fmt.Println("AVISO:", t) })
	fmt.Println("sirviendo en http://127.0.0.1:" + puerto + "/")
	log.Fatal(http.ListenAndServe("127.0.0.1:"+puerto, rutas()))
}
