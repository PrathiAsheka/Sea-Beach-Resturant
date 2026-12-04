/* Front-end-only form: validates on blur, lists errors in a linked
   summary, shows a loading state, then a success message. No backend. */
import { useEffect, useRef, useState } from "react";

export default function ValidatedForm({ id, children, success, successClass = "" }) {
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const [errors, setErrors] = useState([]);
  const [sending, setSending] = useState(false);
  const [doneName, setDoneName] = useState(null);

  const required = () => [...formRef.current.querySelectorAll("[required]")];
  const check = input => {
    const valid = input.checkValidity() && input.value.trim() !== "";
    input.closest(".field")?.classList.toggle("error", !valid);
    input.setAttribute("aria-invalid", !valid);
    return valid;
  };

  useEffect(() => {
    const form = formRef.current;
    const date = form.querySelector('input[type="date"]');
    if (date) date.min = new Date().toISOString().split("T")[0];

    const offs = [];
    required().forEach((input, n) => {
      // link each error message to its field for screen readers
      const err = input.closest(".field")?.querySelector(".err");
      if (err) {
        err.id = err.id || `${id}-err-${n}`;
        input.setAttribute("aria-describedby", err.id);
      }
      const blur = () => { if (input.value || input.dataset.touched) check(input); input.dataset.touched = 1; };
      const fix = () => { if (input.closest(".field.error")) check(input); };
      input.addEventListener("blur", blur);
      input.addEventListener("input", fix);
      input.addEventListener("change", fix);
      offs.push(() => { input.removeEventListener("blur", blur); input.removeEventListener("input", fix); input.removeEventListener("change", fix); });
    });
    return () => offs.forEach(f => f());
  }, [id]);

  useEffect(() => { if (errors.length) summaryRef.current.focus(); }, [errors]);
  useEffect(() => {
    if (doneName === null) return;
    successRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    successRef.current.focus({ preventScroll: true });
  }, [doneName]);

  const onSubmit = e => {
    e.preventDefault();
    const bad = required().filter(i => !check(i));
    if (bad.length) {
      setErrors(bad.map(i => ({ id: i.id, text: i.closest(".field").querySelector(".err").textContent })));
      return;
    }
    setErrors([]);
    setSending(true);
    setTimeout(() => {
      const name = formRef.current.querySelector('[name="name"]')?.value.trim().split(" ")[0] || "friend";
      setDoneName(name);
    }, 700);
  };

  return (
    <>
      <form id={id} ref={formRef} data-validate noValidate onSubmit={onSubmit} style={doneName !== null ? { display: "none" } : undefined}
            aria-busy={sending} className={sending ? "is-sending" : ""}>
        <div ref={summaryRef} className={`error-summary${errors.length ? " show" : ""}`} tabIndex={-1} role="alert">
          {errors.length > 0 && (
            <>
              <h4>Please fix {errors.length} {errors.length > 1 ? "fields" : "field"}:</h4>
              <ul>
                {errors.map(er => (
                  <li key={er.id}><a href={`#${er.id}`} onClick={ev => { ev.preventDefault(); ev.stopPropagation(); document.getElementById(er.id).focus(); }}>{er.text}</a></li>
                ))}
              </ul>
            </>
          )}
        </div>
        {typeof children === "function" ? children({ sending }) : children}
      </form>
      <div ref={successRef} className={`form-success ${successClass}${doneName !== null ? " show" : ""}`} role="status" tabIndex={-1}>
        {doneName !== null && success(doneName)}
      </div>
    </>
  );
}
