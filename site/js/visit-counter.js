if (location.host === "cloud-practitioner.sintitulo.dev" && window === window.top) {
  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.dataset.cfBeacon = JSON.stringify({ token: "f286a86bbd47465c9008bfab0522d80b" });
  document.head.append(script);
}
