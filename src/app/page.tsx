import { Directory } from "@/components/directory/directory";
import { catalog } from "@/data/catalog";

export default function HomePage() {
  return <Directory servers={catalog} />;
}
