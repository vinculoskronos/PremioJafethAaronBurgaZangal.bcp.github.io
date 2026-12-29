const STREAM_EMBED_URL = "https://www.youtube.com/embed/VIDEO_ID";

function mountStream(containerId, url) {
  const container = document.getElementById(containerId);
  if (!container || !url) return;

  const iframe = document.createElement("iframe");
  iframe.src = url;
  iframe.title = "Transmisión en vivo";
  iframe.loading = "lazy";
  iframe.allow = "autoplay; fullscreen; picture-in-picture";
  iframe.allowFullscreen = true;

  container.replaceChildren(iframe);
}

mountStream("stream-box", STREAM_EMBED_URL);