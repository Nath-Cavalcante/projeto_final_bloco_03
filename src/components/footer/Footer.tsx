function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-green-500 text-white">
                <div className="container flex flex-col items-center py-12">
                    <p className='text-xl font-bold'>
                            Projeto 03 Generation | Copyright: {data}
                        </p>
                </div>
            </div>
        </>
    )
}

export default Footer