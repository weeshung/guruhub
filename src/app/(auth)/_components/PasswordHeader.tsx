export const PasswordHeader = ( { label }: { label: string }) => {
    return (
        <div className="space-y-2">
            <div className="text-center">GuruHub</div>
            <h1 className="text-center text-xl font-bold">{label} password</h1>
        </div>
    )
}
