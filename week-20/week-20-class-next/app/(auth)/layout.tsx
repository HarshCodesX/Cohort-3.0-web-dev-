export default function layout({children}: {
    children: React.ReactNode
}){
    return <div>
        <div>header</div>
        {children}
        <div>footer</div>
    </div>
}