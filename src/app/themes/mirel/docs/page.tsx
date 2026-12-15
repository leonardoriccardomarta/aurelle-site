import { permanentRedirect } from "next/navigation";

export default function MirelDocsRedirectPage() {
  permanentRedirect("/docs");
}
