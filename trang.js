// Nút chép số tài khoản. Không có mã nào của bên khác, không gửi gì đi đâu.
const button = document.querySelector("[data-copy]"), said = button.querySelector("span"), first = said.textContent;
let back;

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {            // trình duyệt cũ, hay trang mở thẳng từ máy
    const box = Object.assign(document.createElement("textarea"), { value: text });
    document.body.append(box);
    box.select();
    const done = document.execCommand("copy");
    box.remove();
    return done;
  }
}

button.addEventListener("click", async () => {
  const done = await copy(button.dataset.copy);
  said.textContent = done ? button.dataset.done : button.dataset.fail;
  button.classList.toggle("done", done);
  clearTimeout(back);
  back = setTimeout(() => { said.textContent = first; button.classList.remove("done"); }, 3200);
});
