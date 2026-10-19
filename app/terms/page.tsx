import LegalPage from "@/components/legal/legal-page";
import { termsOfService } from "@/lib/legal";

export const metadata = {
  title: "Terms of Service — GramVoice Deskphone",
  description: "The terms that govern your use of GramVoice Deskphone.",
};

export default function TermsPage() {
  return <LegalPage doc={termsOfService} />;
}
