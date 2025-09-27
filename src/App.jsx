// App.jsx
import { useState } from 'react';
import './App.css';

// Diccionario de signos del zodíaco con sus rangos de fecha, descripciones y ruta de imagen
const zodiacSigns = {
  aries: {
    start: '03-21',
    end: '04-19',
    description: 'Fuego indomable. Pionero y lleno de energía. Liderazgo innato. Acepta nuevos desafíos.',
    image: '/signos/aries.jpeg'
  },
  tauro: {
    start: '04-20',
    end: '05-20',
    description: 'Tierra firme. Leal y persistente. Valora la estabilidad y el confort. Disfruta de la belleza.',
    image: '/signos/tauro.jpg'
  },
  geminis: {
    start: '05-21',
    end: '06-20',
    description: 'Aire adaptable. Curioso, comunicativo y versátil. Siempre en busca de nuevas ideas. El alma de la fiesta.',
    image: '/signos/geminis.jpg'
  },
  cancer: {
    start: '06-21',
    end: '07-22',
    description: 'Agua emocional. Protector, intuitivo y sensible. Valora el hogar y la familia. Empático y cariñoso.',
    image: '/signos/cancer.jpg'
  },
  leo: {
    start: '07-23',
    end: '08-22',
    description: 'Fuego majestuoso. Carismático, generoso y seguro de sí mismo. Le encanta ser el centro de atención. Creativo.',
    image: '/signos/leo.jpeg'
  },
  virgo: {
    start: '08-23',
    end: '09-22',
    description: 'Tierra analítica. Perfeccionista, práctico y detallista. Busca la eficiencia y el orden. Muy servicial.',
    image: '/signos/virgo.jpeg'
  },
  libra: {
    start: '09-23',
    end: '10-22',
    description: 'Aire equilibrado. Justo, diplomático y sociable. Busca la armonía en todas sus relaciones. Estético.',
    image: '/signos/libra.jpeg'
  },
  escorpio: {
    start: '10-23',
    end: '11-21',
    description: 'Agua intensa. Apasionado, enigmático y determinado. Profundo y transformador. Leal pero misterioso.',
    image: '/signos/escorpio.jpg'
  },
  sagitario: {
    start: '11-22',
    end: '12-21',
    description: 'Fuego aventurero. Optimista, libre y filosófico. Ama viajar y explorar nuevas ideas. Honesto y directo.',
    image: '/signos/sagitario.jpg'
  },
  capricornio: {
    start: '12-22',
    end: '01-19',
    description: 'Tierra ambiciosa. Disciplinado, responsable y persistente. Enfocado en sus metas. Confiable y tradicional.',
    image: '/signos/capricornio.jpg'
  },
  acuario: {
    start: '01-20',
    end: '02-18',
    description: 'Aire innovador. Original, independiente y humanitario. Busca el progreso y la libertad. Un visionario.',
    image: '/signos/acuario.jpg'
  },
  piscis: {
    start: '02-19',
    end: '03-20',
    description: 'Agua soñadora. Compasivo, artístico e intuitivo. Conectado con el mundo espiritual. Empático y romántico.',
    image: '/signos/piscis.jpg'
  }
};

function App() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState(''); // Date of Birth (Fecha de Nacimiento)
  const [horoscope, setHoroscope] = useState(null); // Para almacenar el resultado del horóscopo

  const calculateZodiacSign = (dateString) => {
    if (!dateString) return null;

    const [year, month, day] = dateString.split('-').map(Number); // dateString formato YYYY-MM-DD
    const birthDate = new Date(year, month - 1, day); // month - 1 porque los meses en JS son 0-indexados

    for (const signName in zodiacSigns) {
      const sign = zodiacSigns[signName];
      const startMonth = parseInt(sign.start.split('-')[0]);
      const startDay = parseInt(sign.start.split('-')[1]);
      const endMonth = parseInt(sign.end.split('-')[0]);
      const endDay = parseInt(sign.end.split('-')[1]);

      // Manejar Capricornio que cruza el año
      if (startMonth > endMonth) { // Por ejemplo, Sagitario (Nov-Dic), Capricornio (Dic-Ene)
        if ((birthDate.getMonth() + 1 === startMonth && birthDate.getDate() >= startDay) ||
            (birthDate.getMonth() + 1 === endMonth && birthDate.getDate() <= endDay)) {
          return { name: signName, ...sign };
        }
      } else {
        if ((birthDate.getMonth() + 1 > startMonth || (birthDate.getMonth() + 1 === startMonth && birthDate.getDate() >= startDay)) &&
            (birthDate.getMonth() + 1 < endMonth || (birthDate.getMonth() + 1 === endMonth && birthDate.getDate() <= endDay))) {
          return { name: signName, ...sign };
        }
      }
    }
    return null; // Si no se encuentra ningún signo (debería cubrir todos los casos)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const signInfo = calculateZodiacSign(dob);
    if (signInfo) {
      setHoroscope({
        userName: name,
        sign: signInfo.name,
        description: signInfo.description,
        image: signInfo.image
      });
    } else {
      setHoroscope(null);
      alert('Por favor, introduce una fecha de nacimiento válida.');
    }
  };

  return (
    <div className="horoscope-container">
      <h1 className="main-title">Horóscopo Místico</h1>
      <div className="content-wrapper">
        <div className="input-card">
          <h2 className="card-title">Tu Destino Astral</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Nombre</label>
            <input
              type="text"
              id="name"
              placeholder="Escribe tu nombre..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="dob">Fecha de Nacimiento</label>
            <input
              type="date"
              id="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />

            <button type="submit">CALCULAR HORÓSCOPO</button>
          </form>
        </div>

        <div className="output-card">
          <h2 className="card-title">Resultado</h2>
          {horoscope ? (
            <>
              <p className="sign-text">Tu signo es: <span>{horoscope.sign.toUpperCase()}</span></p>
              <div className="sign-image-wrapper">
                <img src={horoscope.image} alt={horoscope.sign} className="sign-image" />
              </div>
              <p className="user-name-output">{horoscope.userName}:</p>
              <p className="sign-description">{horoscope.description}</p>
            </>
          ) : (
            <p className="no-horoscope-message">Introduce tus datos para conocer tu horóscopo.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;