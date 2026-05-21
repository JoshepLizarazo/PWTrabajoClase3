export default function MyData(){
    const producto = [
        {nombre:'XBOX', id:1, precio:1500000},
        {nombre:'GTAVI', id:2, precio:500000},
        {nombre:'Loquendo', id:3, precio:300000},
    ];

    const listaProductos = producto.map(producto=>
        <li key={producto.id}>
            {producto.nombre} - {producto.precio}
        </li>
    );

    return (
        <>
            {listaProductos}
        </>
    )
}