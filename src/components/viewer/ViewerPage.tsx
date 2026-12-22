"use client";

import { useState } from "react";
import { BASE_SIZE, MEASUREMENTS, VIEWER_SIZES } from "./data";
import type { ModelId } from "./garment";
import { Viewer360Stage } from "./Viewer360";
import styles from "./Viewer360.module.css";

/** Full viewer page: stage, measurement table and notes on what the model can and cannot show. */
export function ViewerPage() {
  const [model, setModel] = useState<ModelId>("M");
  const [size, setSize] = useState(BASE_SIZE);
  return (
    <div className={styles.root}>
      <header>
        <h1>Huehanna en 360°</h1>
        <p>Prototipo gratuito hecho a partir del tech pack v4.4, talla M. Arrastra para girar, rueda o pellizco para acercar.</p>
      </header>
      <main>
        <Viewer360Stage model={model} onModelChange={setModel} size={size} onSizeChange={setSize} />
        <aside className={styles.aside}>
          <div>
            <h2>
              Medidas, talla {VIEWER_SIZES[size]}
              {model === "M" ? " (hombre)" : " (mujer)"}
            </h2>
            <table className={styles.table}>
              <tbody>
                {MEASUREMENTS[model].map(([code, name, values]) => (
                  <tr key={code}>
                    <td>
                      <small>{code}</small> {name}
                    </td>
                    <td>{values[size]} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.note}>Prenda acabada, en plano, en cm (tech pack v4.4). El modelo se escala con la talla.</p>
          </div>
          <div>
            <h2>Lo que ves</h2>
            <ul className={styles.ok}>
              <li>Silueta y proporciones con las medidas del tech pack (hombre: cuello vuelto, manga recta; mujer: cuello embudo, manga globo con puño largo).</li>
              <li>Rayos que bajan del canalé del cuello y símbolos en hilo brillante sobre fondo mate, que se apagan hacia el pecho.</li>
              <li>Hombre: botón del ave dorado a la izquierda de quien lo lleva. Mujer: sin botón delante, ojal en lágrima detrás con gancho, cadena y barrita.</li>
              <li>Línea carmín dentro del cuello, solo visible donde dobla.</li>
            </ul>
          </div>
          <div>
            <h2>Lo que no consigue</h2>
            <ul className={styles.no}>
              <li>La caída: es una forma fija. No pesa, no cuelga ni hace arrugas al moverse.</li>
              <li>El relieve es un truco de luz. De lado o muy de cerca se ve plano.</li>
              <li>No hay cuerpo ni avatar, y los símbolos son provisionales.</li>
            </ul>
          </div>
          <div className={styles.verdict}>
            <h2>Veredicto</h2>
            <p>Sirve para enseñar la idea y probar la web. Para vender una pieza de 245 € no basta: el cliente de lujo quiere ver la tela real.</p>
            <div className={styles.path}>
              <div>
                <i className={styles.dot} />
                <b>Ahora (gratis)</b>
                <span>Este visor, como avance en la web.</span>
              </div>
              <div>
                <i className={styles.dot} />
                <b>Febrero–marzo, sin muestra</b>
                <span>CLO3D con freelance, solo si necesitas imágenes antes del proto.</span>
              </div>
              <div>
                <i className={styles.dot} />
                <b>Abril, con la muestra</b>
                <span>Giro 360 fotográfico del jersey real en maniquí invisible: lo más fiel y lo más barato.</span>
              </div>
            </div>
          </div>
          <p className={styles.note}>Modelo procedural en three.js. Medidas aproximadas; no sirve como referencia de patrón.</p>
        </aside>
      </main>
    </div>
  );
}
