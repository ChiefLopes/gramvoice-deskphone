import LegalPage from "@/components/legal/legal-page";
import { privacyPolicy } from "@/lib/legal";

export const metadata = {
  title: "Privacy Policy — GramVoice Deskphone",
  description: "How GramVoice Deskphone collects, uses, stores and protects your personal information.",
};

export default function PrivacyPage() {
  return <LegalPage doc={privacyPolicy} />;
}
