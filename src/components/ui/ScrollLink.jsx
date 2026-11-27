import { scrollToId } from "../../lib/scroll.js";

/**
 * Link interno (#secção) com deslize suave — substitui os listeners
 * `a[href^="#bn-"]` do script original. `onNavigate` corre antes do deslize.
 */
export default function ScrollLink({ to, onNavigate, children, ...rest }) {
  return (
    <a
      href={"#" + to}
      onClick={(e) => {
        onNavigate?.(e);
        if (scrollToId(to)) e.preventDefault();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
