function tableOfContents() {
  const articles = document.getElementById("article");
  if (!articles) return;

  const headings = articles.querySelectorAll("h1, h2, h3, h4, h5, h6");
  if (!headings.length) return;

  const toc = document.createElement("div");
  toc.className = "toccontainer";

  const list = document.createElement("ul");
  list.className = "toclist";

  headings.forEach((heading, i) => {
    if (!heading.id) heading.id = `heading-${i}`;

    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${heading.id}`;
    a.textContent = heading.textContent;
    // indent by level: h1=0, h2=1, h3=2...
    a.style.paddingLeft = `${(heading.tagName[1] - 1) * 1}rem`;

    li.appendChild(a);
    list.appendChild(li);
  });

  toc.appendChild(list);
  articles.prepend(toc);
}

tableOfContents();
