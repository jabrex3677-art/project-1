import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Card from './components/Card'

function App() {
  const santri = [
    {
      id: 1,
      nama: 'Ahmad',
      kelas: 'XI',
      hafalan: '5 Juz'
    },
    {
      id: 2,
      nama: 'Fatih',
      kelas: 'XI',
      hafalan: '8 Juz'
    },
    {
      id: 3,
      nama: 'Zidan',
      kelas: 'XI',
      hafalan: '10 Juz'
    }
  ]

  return (
    <div >
      <h1>Data Santri</h1>

      {santri.map((item) => (
        <Card
          key={item.id}
          nama={item.nama}
          kelas={item.kelas}
          hafalan={item.hafalan}
        />
      ))}
    </div>
  )
}

export default App

// import Card from './components/Card'

// function App() {
//   const santri = [
//     {
//       id: 1,
//       nama: 'Ahmad',
//       kelas: 'XI',
//       hafalan: '5 Juz'
//     },
//     {
//       id: 2,
//       nama: 'Fatih',
//       kelas: 'XI',
//       hafalan: '8 Juz'
//     },
//     {
//       id: 3,
//       nama: 'Zidan',
//       kelas: 'XI',
//       hafalan: '10 Juz'
//     }
//   ]

//   return (
//     <div>
//       <h1 style={{ textAlign: 'center' }}>
//         Data Santri
//       </h1>

//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         gap: '20px'
//       }}>
//         {santri.map((item) => (
//           <Card
//             key={item.id}
//             nama={item.nama}
//             kelas={item.kelas}
//             hafalan={item.hafalan}
//           />
//         ))}
//       </div>
//     </div>
//   )
// }

// export default App