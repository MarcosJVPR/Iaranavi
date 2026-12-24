import type { LegalOwner } from "@/lib/legal";

/* Legal notice and privacy. Owner details come from environment variables (see src/lib/legal.ts). */

export function PrivacyES({ owner }: { owner: LegalOwner }) {
  return (
    <>
      <h1>Aviso legal y privacidad</h1>
      <h2>Titular</h2>
      <p>{owner.name}, NIF {owner.taxId}, {owner.address}. Correo: <a href={`mailto:${owner.email}`}>{owner.email}</a>.</p>
      <h2>Qué datos usamos y para qué</h2>
      <p><b>Lista de espera.</b> Tu correo, para avisarte cuando abra la preventa. Base: tu consentimiento, que das al marcar la casilla. Guardamos también el idioma, la fecha y el texto que aceptaste. Lo conservamos hasta que te des de baja.</p>
      <h2>Con quién se comparten</h2>
      <p>Solo con quien nos ayuda a dar el servicio: Supabase (base de datos, alojada en la Unión Europea) y Vercel (alojamiento de la web). Cuando un proveedor está fuera de la UE, trabaja con las garantías que exige el RGPD. No vendemos tus datos.</p>
      <h2>Cookies</h2>
      <p>La web no usa cookies de publicidad ni de seguimiento. Solo recuerda en tu navegador el idioma que eliges.</p>
      <h2>Tus derechos</h2>
      <p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos, y retirar tu consentimiento cuando quieras, escribiendo a <a href={`mailto:${owner.email}`}>{owner.email}</a>. Si no estás conforme con nuestra respuesta, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
    </>
  );
}

export function PrivacyEN({ owner }: { owner: LegalOwner }) {
  return (
    <>
      <h1>Legal notice and privacy</h1>
      <h2>Owner</h2>
      <p>{owner.name}, tax ID {owner.taxId}, {owner.address}. Email: <a href={`mailto:${owner.email}`}>{owner.email}</a>.</p>
      <h2>What data we use and why</h2>
      <p><b>Waitlist.</b> Your email, to tell you when the presale opens. Basis: your consent, given by ticking the box. We also keep the language, the date and the text you agreed to. We keep it until you unsubscribe.</p>
      <h2>Who we share it with</h2>
      <p>Only those who help us run the service: Supabase (database, hosted in the European Union) and Vercel (website hosting). Where a provider is outside the EU, it works under the safeguards the GDPR requires. We do not sell your data.</p>
      <h2>Cookies</h2>
      <p>This site uses no advertising or tracking cookies. It only remembers the language you choose in your browser.</p>
      <h2>Your rights</h2>
      <p>You can ask for access, correction, deletion, objection, restriction and portability of your data, and withdraw consent at any time, by writing to <a href={`mailto:${owner.email}`}>{owner.email}</a>. If you are not satisfied with our answer, you can complain to the Spanish Data Protection Agency (aepd.es).</p>
    </>
  );
}
