import { Check, Copy, ExternalLink, Mail, MessageCircle, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

type ContactProps = {
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
};

export function ContactSection({ email, phoneDisplay, whatsappUrl, linkedinUrl, githubUrl }: ContactProps) {
  const mountedAt = useRef(Date.now());
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const buildComposedText = () => {
    const header = company ? `${name.trim()} (${company.trim()})` : name.trim();
    return `Olá Tássio,\n\n${message.trim()}\n\n— ${header}${senderEmail ? `\nContato: ${senderEmail.trim()}` : ""}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Anti-spam: honeypot field or sub-second automated submission
    if (honeypot.trim() !== "" || Date.now() - mountedAt.current < 1200) {
      setFeedback("Mensagem processada.");
      return;
    }

    const subject = encodeURIComponent(
      `Contato via Portfólio — ${company.trim() ? `${name.trim()} (${company.trim()})` : name.trim()}`
    );
    const body = encodeURIComponent(buildComposedText());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setFeedback("Seu cliente de e-mail foi aberto com a mensagem preenchida.");
  };

  const handleWhatsAppSend = () => {
    if (honeypot.trim() !== "") return;
    if (!name.trim() && !message.trim()) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const text = encodeURIComponent(buildComposedText());
    window.open(`https://wa.me/5561982970840?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" aria-labelledby="heading-contato" className="scroll-mt-20 border-t border-line py-16">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">Contato</p>
          <h2 id="heading-contato" className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink">
            Vamos conversar sobre a sua vaga ou equipe de dados?
          </h2>
          <p className="mt-3 text-base text-mute">
            Disponível para vagas como <strong className="font-semibold text-ink">Analista de Dados Pleno</strong>{" "}
            (Python, SQL, Power BI, SAS) em regime CLT — remoto ou em Brasília/DF.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void copyEmail()}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              {copied ? <Check className="size-4 text-ok" aria-hidden="true" /> : <Copy className="size-4 text-accent" aria-hidden="true" />}
              {copied ? "E-mail copiado!" : email}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              <MessageCircle className="size-4 text-ok" aria-hidden="true" />
              WhatsApp {phoneDisplay}
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
            <li>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                <Mail className="size-4" aria-hidden="true" />
                E-mail direto
              </a>
            </li>
            <li>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                LinkedIn
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline"
              >
                GitHub
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-line bg-surface p-6"
          aria-label="Formulário de contato direto"
        >
          {/* Anti-spam honeypot field — hidden from sighted & assistive users, zero client secrets */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website_url">Não preencha este campo</label>
            <input
              id="website_url"
              name="website_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
                Seu nome *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Ana Souza"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-mute/70"
              />
            </div>

            <div>
              <label htmlFor="contact-company" className="block text-xs font-semibold text-ink">
                Empresa / Vaga
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex.: Analista de Dados Pleno"
                className="mt-1.5 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-mute/70"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-email" className="block text-xs font-semibold text-ink">
              Seu e-mail
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="nome@empresa.com.br"
              className="mt-1.5 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-mute/70"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="block text-xs font-semibold text-ink">
              Mensagem *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Conte brevemente sobre a oportunidade ou projeto..."
              className="mt-1.5 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-mute/70"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-ink transition-opacity hover:opacity-90"
            >
              <Send className="size-4" aria-hidden="true" />
              Enviar por e-mail
            </button>

            <button
              type="button"
              onClick={handleWhatsAppSend}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              <MessageCircle className="size-4 text-ok" aria-hidden="true" />
              Enviar no WhatsApp
            </button>
          </div>

          {feedback && (
            <p className="mt-3 text-xs font-medium text-ok" role="status">
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
