const linksContainer = document.querySelector("#links");

async function loadLinks() {
  try {
    const response = await fetch("links.json");
    if (!response.ok) {
      throw new Error(`Could not load links.json (${response.status})`);
    }

    const links = await response.json();
    if (!Array.isArray(links)) {
      throw new Error("links.json must contain an array of links");
    }

    const cards = links.map((link, index) => {
      if (!link || typeof link.title !== "string" ||
          typeof link.description !== "string" || typeof link.url !== "string" ||
          typeof link.image !== "string") {
        throw new Error(`Invalid link at index ${index}`);
      }

      const url = new URL(link.url, document.baseURI);
      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error(`Unsupported URL at index ${index}`);
      }

      const card = document.createElement("a");
      card.className = "link-card";
      card.href = url.href;

      const imageWrap = document.createElement("div");
      imageWrap.className = "card-image";
      const image = document.createElement("img");
      image.src = link.image;
      image.alt = "";
      imageWrap.append(image);

      const content = document.createElement("div");
      content.className = "card-content";
      const number = document.createElement("span");
      number.className = "card-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const title = document.createElement("h3");
      title.textContent = link.title;
      const description = document.createElement("p");
      description.textContent = link.description;
      const action = document.createElement("span");
      action.className = "card-action";
      action.setAttribute("aria-hidden", "true");
      action.textContent = "EXPLORE";
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      action.append(arrow);
      content.append(number, title, description, action);
      card.append(imageWrap, content);
      return card;
    });

    if (cards.length === 0) {
      linksContainer.textContent = "No links here yet. Add one to links.json to get started.";
    } else {
      linksContainer.replaceChildren(...cards);
    }
  } catch (error) {
    console.error("Unable to display links:", error);
    linksContainer.textContent = "Sorry, the links couldn't be loaded. Please try again later.";
  }
}

loadLinks();
