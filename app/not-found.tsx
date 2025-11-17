import Link from "next/link"

function NotFound() {
    return (
        <div className="h-screen w-screen flex items-center not-found container mx-auto">
            <div className="container flex flex-col md:flex-row items-center justify-center px-5 text-gray-700">
                <div className="max-w-md flex flex-col gap-6">
                    <div className="text-5xl font-dark font-bold">404</div>
                    <p className="text-2xl md:text-3xl font-light leading-normal">
                        Sorry we could&apos;t find this page.
                    </p>
                    <Link href='/' className='px-4 text-center inline py-2 text-sm font-medium leading-5 shadow'>
                        Back to homepage
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default NotFound