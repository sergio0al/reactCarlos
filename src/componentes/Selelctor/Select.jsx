const grupos = ["SMR1", "SMR2", "ASIR1", "ASIR2", "DAM1", "DAM2", "DAW1", "DAW2"];

export function Select({ value, onChange, opciones }) {
  return (
    <select value={value} onChange={onChange} className='border box-border border-black rounded-md p-2 px-10 font-semibold ml-88 text-xs'>
      {opciones.map((p) => (
        <option key={p.id} value={p.siglas}>
          {p.siglas}
        </option>
      ))}
    </select>
  )
}