
import React from 'react'
import ReactDOM from 'react-dom/client'
import {PieChart,Pie,Tooltip} from 'recharts'

function App(){
 const [saldo,setSaldo]=React.useState(0)
 const [v,setV]=React.useState('')
 const data=[{name:'Saldo',value:Math.max(0,saldo)},{name:'Usado',value:Math.max(1,-saldo)}]
 return <div style={{fontFamily:'Arial',padding:20}}>
 <h1>Finances</h1>
 <h2>Saldo: R$ {saldo.toFixed(2)}</h2>
 <input value={v} onChange={e=>setV(e.target.value)} placeholder="Valor"/>
 <button onClick={()=>{setSaldo(saldo+Number(v||0));setV('')}}>Receita</button>
 <button onClick={()=>{setSaldo(saldo-Number(v||0));setV('')}}>Despesa</button>
 <PieChart width={400} height={250}><Pie data={data} dataKey="value" outerRadius={80}/><Tooltip/></PieChart>
 </div>
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
