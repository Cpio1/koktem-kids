let locks = 0;

/** Блокирует прокрутку страницы под модальным окном без скачка ширины. */
export function lockScroll() {
  const h = document.documentElement;
  if (locks++ === 0) {
    const bar = window.innerWidth - h.clientWidth;
    h.style.overflow = "hidden";
    if (bar) document.body.style.paddingRight = `${bar}px`;
  }
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (--locks === 0) {
      h.style.overflow = "";
      document.body.style.paddingRight = "";
    }
  };
}

export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  history.pushState(null, "", `#${id}`);
}
