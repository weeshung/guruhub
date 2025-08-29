type Props = { title: string }

export const LoginRegisterHeader = ( { title }: Props) => {
    return (
        <div>
            <h1 className="text-xl font-bold">{title}</h1>
            <div className="text-sm font-mono mb-8">to continue to GuruHub</div>
        </div>
    )
}
