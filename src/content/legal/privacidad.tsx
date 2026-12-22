/* Legal text: draft pending review by a lawyer. Highlighted items are still to be filled in. */

export function PrivacyES() {
  return (
    <>
      <h1>Privacidad</h1>
      <p className="draft">Borrador para revisar con un abogado o gestor antes de publicar. Lo marcado en amarillo está pendiente.</p>
      <h2>Responsable</h2>
      <p><mark>[Titular pendiente]</mark>, NIF <mark>[pendiente]</mark>, <mark>[dirección pendiente]</mark>, Madrid. Correo para privacidad: <mark>[pendiente]</mark>.</p>
      <h2>Qué datos usamos y para qué</h2>
      <ul>
      <li><b>Lista de espera.</b> Tu correo, para avisarte cuando abra la preventa. Base: tu consentimiento. Lo guardamos hasta que te des de baja, que puedes hacer en cada correo.</li>
      <li><b>Pedidos.</b> Nombre, correo, teléfono y dirección de envío, para preparar y entregar tu pieza y atenderte. Base: el contrato de compra. Las facturas se guardan el tiempo que exige la ley (6 años).</li>
      <li><b>Pago.</b> Lo procesa Stripe. Nosotros no vemos ni guardamos los datos de tu tarjeta.</li>
      <li><b>WhatsApp.</b> Si nos escribes por WhatsApp, Meta trata esos mensajes según su propia política.</li>
      </ul>
      <h2>Con quién se comparten</h2>
      <p>Solo con quien nos ayuda a darte el servicio: Vercel (alojamiento de la web), Stripe (pagos), <mark>[servicio de correo pendiente]</mark> y <mark>[transportista pendiente]</mark>. Algunos están fuera de la UE y trabajan con las garantías que exige el RGPD. No vendemos tus datos.</p>
      <h2>Cookies</h2>
      <p>La web no usa cookies de publicidad ni de seguimiento. Stripe usa cookies técnicas durante el pago para evitar fraudes. <mark>[Revisar si se añade analítica.]</mark></p>
      <h2>Tus derechos</h2>
      <p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos, y retirar tu consentimiento cuando quieras, escribiendo a <mark>[correo pendiente]</mark>. Si no estás conforme con nuestra respuesta, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
    </>
  );
}

export function PrivacyEN() {
  return (
    <>
      <h1>Privacy</h1>
      <p className="draft">Draft to be checked by a lawyer or accountant before publishing. Highlighted items are pending.</p>
      <h2>Controller</h2>
      <p><mark>[Owner pending]</mark>, tax ID <mark>[pending]</mark>, <mark>[address pending]</mark>, Madrid. Privacy email: <mark>[pending]</mark>.</p>
      <h2>What data we use and why</h2>
      <ul>
      <li><b>Waitlist.</b> Your email, to tell you when the presale opens. Basis: your consent. Kept until you unsubscribe, which you can do from any email.</li>
      <li><b>Orders.</b> Name, email, phone and delivery address, to prepare and deliver your piece and help you. Basis: the purchase contract. Invoices are kept as long as the law requires (6 years).</li>
      <li><b>Payment.</b> Handled by Stripe. We never see or store your card details.</li>
      <li><b>WhatsApp.</b> If you write to us on WhatsApp, Meta handles those messages under its own policy.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>Only those who help us serve you: Vercel (website hosting), Stripe (payments), <mark>[email service pending]</mark> and <mark>[carrier pending]</mark>. Some are outside the EU and work under the safeguards the GDPR requires. We do not sell your data.</p>
      <h2>Cookies</h2>
      <p>This site uses no advertising or tracking cookies. Stripe uses technical cookies during payment to prevent fraud. <mark>[Review if analytics is added.]</mark></p>
      <h2>Your rights</h2>
      <p>You can ask for access, correction, deletion, objection, restriction and portability of your data, and withdraw consent at any time, by writing to <mark>[email pending]</mark>. If you are not satisfied with our answer, you can complain to the Spanish Data Protection Agency (aepd.es).</p>
    </>
  );
}

