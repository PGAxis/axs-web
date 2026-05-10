async function fetchLatestVersion() {
  const response = await fetch(
    "https://api.github.com/repos/PGAxis/AxsFileFormat/releases/latest"
  );
  const data = await response.json();
  const version = data.tag_name?.replace("v", "");
  if (version) {
    document.querySelectorAll(".axs-version").forEach(el => {
      el.innerHTML = el.innerHTML.replace(/\{\{version\}\}/g, version);
    });
  }
}

fetchLatestVersion();