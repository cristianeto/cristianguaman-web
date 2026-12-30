import { notFound } from "next/navigation";

/** Any address the site does not have, so it gets the 404 page in its language. */
export default function UnknownPage() {
  notFound();
}
