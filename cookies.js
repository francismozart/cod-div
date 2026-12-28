// Aviso de cookies. El píxel de Meta solo se carga si la persona acepta.
// Cada página que mide visitas define window.pixelEventos antes de este archivo.
{
    const PIXEL = "3046214605584924";
    const CLAVE = "cookies-meta";
    const lee = () => {
        try {
            return localStorage.getItem(CLAVE);
        } catch {
            return null;
        }
    };
    const guarda = (v) => {
        try {
            localStorage.setItem(CLAVE, v);
        } catch {
            // Sin almacenamiento, el aviso vuelve a salir en la próxima página.
        }
    };

    const cargaPixel = () => {
        if (window.fbq || !window.pixelEventos) return;
        const n = (window.fbq = function () {
            n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        });
        window._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = "2.0";
        n.queue = [];
        const s = document.createElement("script");
        s.async = true;
        s.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.append(s);
        fbq("init", PIXEL);
        window.pixelEventos.forEach((e) => fbq(...e));
    };

    const borraDatos = () => {
        const partes = location.hostname.split(".");
        const dominios = ["", ...partes.map((_, i) => `; domain=.${partes.slice(i).join(".")}`)];
        for (const nombre of ["_fbp", "_fbc"]) {
            for (const d of dominios) document.cookie = `${nombre}=; path=/; max-age=0${d}`;
        }
        try {
            localStorage.removeItem("lastExternalReferrer");
            localStorage.removeItem("lastExternalReferrerTime");
        } catch {
            // Nada que borrar.
        }
    };

    const estilo = document.createElement("style");
    estilo.textContent = `
        .aviso { position: fixed; inset: auto 0 0; z-index: 60; background: #17130f; color: #fff; font-size: 16px; line-height: 1.4; }
        .aviso[hidden] { display: none; }
        .aviso > div { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; width: min(1160px, 100% - 40px); margin-inline: auto; padding: 14px 0 calc(14px + env(safe-area-inset-bottom)); }
        .aviso p { flex: 1 1 420px; max-width: 72ch; margin: 0; }
        .aviso a { color: inherit; text-underline-offset: 4px; }
        .aviso .opciones { display: flex; flex: 0 1 300px; gap: 10px; }
        .aviso button { flex: 1; min-height: 46px; padding: 0 18px; border: 0; border-radius: 9px; background: #fff; color: #17130f; font: inherit; font-weight: 700; cursor: pointer; }
        .aviso button:hover { background: #ece6df; }
        .aviso :focus-visible { outline: 3px solid #ffd35c; outline-offset: 3px; }
        @media (max-width: 600px) { .aviso .opciones, .aviso p { flex-basis: 100%; } }
        [data-cookies] { padding: 10px 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
        [data-cookies]:hover { text-decoration-thickness: 2px; }
    `;
    document.head.append(estilo);

    const aviso = document.createElement("section");
    aviso.className = "aviso";
    aviso.setAttribute("aria-label", "Aviso de cookies");
    aviso.hidden = true;
    aviso.innerHTML = `<div>
        <p>Si aceptas, Meta sabrá qué páginas abres aquí, para medir visitas y mostrarte anuncios. El sitio funciona igual si lo rechazas. <a href="/privacidad#cookies">Leer sobre las cookies</a></p>
        <div class="opciones"><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>
    </div>`;
    document.body.prepend(aviso);

    // Con el aviso abierto, deja espacio para poder leer el final de la página.
    const muestra = (abierto) => {
        aviso.hidden = !abierto;
        document.body.style.paddingBottom = abierto ? `${aviso.offsetHeight}px` : "";
    };

    let volver = null;
    aviso.addEventListener("click", (e) => {
        const v = e.target.closest("button")?.dataset.v;
        if (!v) return;
        guarda(v);
        muestra(false);
        volver?.focus();
        if (v === "si") return cargaPixel();
        borraDatos();
        // Si el píxel ya estaba activo, recargar es la forma segura de apagarlo.
        if (window.fbq) location.reload();
    });

    document.querySelectorAll("[data-cookies]").forEach((b) => {
        b.hidden = false;
        b.addEventListener("click", () => {
            volver = b;
            muestra(true);
            aviso.querySelector("button").focus();
        });
    });

    if (lee() === "si") cargaPixel();
    else if (lee() !== "no") muestra(true);
}
