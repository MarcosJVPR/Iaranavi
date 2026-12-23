"use client";

import { useState } from "react";
import { BASE_SIZE, MEASUREMENTS, VIEWER_SIZES } from "./data";
import type { ModelId } from "./garment";
import { Viewer360Stage } from "./Viewer360";
import styles from "./Viewer360.module.css";

/** Full viewer page: stage, measurement table and what the model shows. */
export function ViewerPage() {
  const [model, setModel] = useState<ModelId>("M");
  const [size, setSize] = useState(BASE_SIZE);
  return (
    <div className={styles.root}>
      <header>
        <h1>Huehanna en 360°</h1>
        <p>Talla M. Arrastra para girar, rueda o pellizco para acercar.</p>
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
            <p className={styles.note}>Prenda acabada, en plano, en cm. El modelo se escala con la talla.</p>
          </div>
          <div>
            <h2>Lo que ves</h2>
            <ul className={styles.ok}>
              <li>Silueta y proporciones de la prenda (hombre: cuello vuelto, manga recta; mujer: cuello embudo, manga globo con puño largo).</li>
              <li>Rayos que bajan del canalé del cuello y símbolos en hilo brillante sobre fondo mate, que se apagan hacia el pecho.</li>
              <li>Hombre: botón del ave dorado a la izquierda de quien lo lleva. Mujer: sin botón delante, ojal en lágrima detrás con gancho, cadena y barrita.</li>
              <li>Línea carmín dentro del cuello, solo visible donde dobla.</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
