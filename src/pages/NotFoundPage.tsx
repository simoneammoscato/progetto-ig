import { Link } from "react-router";
import { useLanguage } from "../language/LanguageContext";

export function NotFoundPage() {
  const {ui} = useLanguage();
  return (
    <>
      <title>{`${ui.notFound} · ${ui.title}`}</title>
      <h1>{ui.notFound}</h1>
      <p>
        {ui.notFoundDescription}{' '}
        <Link to='/'>{ui.backToHome}</Link>
      </p>
    </>
  )
}