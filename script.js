// Ce fichier lit content.json et remplit la page. Pas besoin de le modifier.
const CATEGORIES = ["Ropa", "Hogar", "Accesorios para carteras", "Carteras y bolsos"];
const $ = (id) => document.getElementById(id);
const chemin = (p) => (p || "").replace(/^\//, ""); // fonctionne avec ou sans nom de domaine

let contacto = {};

function urlWhatsapp(numero, mensaje) {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
}

// Bouton sous chaque création : WhatsApp en priorité, sinon e-mail
function botonPedido(nombre) {
  const mensaje = `Hola, me interesa este modelo: ${nombre}`;
  const a = element("a", "Preguntar por este modelo", "pedir");
  if (contacto.whatsapp) a.href = urlWhatsapp(contacto.whatsapp, mensaje);
  else if (contacto.email) a.href = `mailto:${contacto.email}?subject=${encodeURIComponent(mensaje)}`;
  else a.href = "#contacto";
  return a;
}

function element(balise, texte, classe) {
  const e = document.createElement(balise);
  if (texte) e.textContent = texte;
  if (classe) e.className = classe;
  return e;
}

function image(source, description) {
  const img = element("img");
  img.src = chemin(source) || "images/portrait.svg";
  img.alt = description || "";
  img.loading = "lazy";
  return img;
}

function afficherCreations(liste, categorie) {
  const visibles = liste.filter((c) => categorie === "Todo" || c.categorie === categorie);
  $("grille").replaceChildren(...visibles.map((c) => {
    const li = element("li");
    li.append(image(c.photo, c.nom), element("h3", c.nom), element("p", c.description));
    if (c.prix) li.append(element("p", c.prix, "prix"));
    li.append(botonPedido(c.nom));
    return li;
  }));
  for (const b of $("filtres").children) b.setAttribute("aria-pressed", String(b.textContent === categorie));
}

function afficher(site) {
  contacto = site.contact;
  for (const e of document.querySelectorAll("[data-texte]")) {
    const [groupe, cle] = e.dataset.texte.split(".");
    e.textContent = site[groupe]?.[cle] ?? "";
  }
  document.title = `${site.marque.nom} : tejidos a crochet`;
  document.querySelector('meta[name="description"]').content = site.marque.description;

  const creations = site.creations || [];
  const presentes = CATEGORIES.filter((cat) => creations.some((c) => c.categorie === cat));

  $("filtres").replaceChildren(...["Todo", ...presentes].map((cat) => {
    const b = element("button", cat);
    b.type = "button";
    b.addEventListener("click", () => afficherCreations(creations, cat));
    return b;
  }));
  afficherCreations(creations, "Todo");

  $("mosaique").replaceChildren(...presentes.slice(0, 4).map((cat) => {
    const b = element("button");
    b.type = "button";
    b.append(image(creations.find((c) => c.categorie === cat).photo, ""), element("span", cat));
    b.firstChild.loading = "eager";
    b.addEventListener("click", () => {
      afficherCreations(creations, cat);
      $("creaciones").scrollIntoView();
    });
    return b;
  }));

  $("etapes").replaceChildren(...(site.commande.etapes || []).map((etape) => {
    const li = element("li");
    li.append(element("h3", etape.titre), element("p", etape.texte));
    return li;
  }));

  $("portrait").src = chemin(site.apropos.photo) || "images/portrait.svg";
  $("portrait").alt = site.apropos.titre;

  const { email, whatsapp, instagram } = site.contact;
  const liens = [];
  const lien = (texte, url) => {
    const a = element("a", texte, "bouton");
    a.href = url;
    liens.push(a);
  };
  if (whatsapp) lien("Escribir por WhatsApp", urlWhatsapp(whatsapp, "Hola, vi tu página y quiero hacer un encargo."));
  if (instagram) lien("Ver en Instagram", `https://www.instagram.com/${instagram.replace(/^.*instagram\.com\/|^@|\/$/g, "")}`);
  if (email) lien("Enviar un correo", `mailto:${email}`);
  $("liens").replaceChildren(...liens);

  // Si l'adresse contient #contact, etc., on y retourne une fois la page remplie
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

fetch("content.json", { cache: "no-cache" })
  .then((r) => r.json())
  .then(afficher)
  .catch(() => {
    $("alerte").hidden = false;
    $("alerte").textContent = location.protocol === "file:"
      ? "Vista previa: abre la página con un servidor local (ver GUIDE.md), no con doble clic."
      : "No se pudo cargar el contenido. Revisa el último cambio en content.json.";
  });
