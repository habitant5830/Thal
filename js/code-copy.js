const preTags = document.querySelectorAll("#article pre");
preTags.forEach((block) => {
  const wrapper = document.createElement("div");
  wrapper.className = "code-wrapper";

  const btn = document.createElement("button");
  btn.className = "copy-btn";
  btn.textContent = "copy";

  block.replaceWith(wrapper);
  wrapper.appendChild(block);
  wrapper.appendChild(btn);

  btn.addEventListener("click", () => {
    navigator.clipboard.writeText(block.innerText).then(() => {
      btn.textContent = "copied";
      setTimeout(() => (btn.textContent = "copy"), 2000);
    });
  });
});
