type Props = {
    children: React.ReactNode
}

const AuthLayout = ({ children }: Props) => {
    return ( 
        <div className="h-full flex justify-center items-center bg-cover bg-[url('/auth/bg-light.png')] dark:bg-[url('/auth/bg-dark.png')]">
            {children}
        </div>
     );
}
 
export default AuthLayout;