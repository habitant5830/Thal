const preTags = document.querySelectorAll("#article pre");
preTags.forEach((block) => {
  const divTag = document.createElement("div");
  const buttonTag = document.createElement("button");
  buttonTag.textContent = "copy command";
  block.replaceWith(divTag);
  divTag.appendChild(block);
  divTag.appendChild(buttonTag);

  buttonTag.addEventListener("click", () => {
    navigator.clipboard.writeText(block.innerText);
    alert("Command Copied Successfully!");
  });
});
