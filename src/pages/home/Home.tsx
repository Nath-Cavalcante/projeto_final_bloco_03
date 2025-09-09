function Home() {
    return (
        <>
            <div className="bg-sky-400 flex justify-center">
                <div className='container grid grid-cols-2 text-amber-800'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-serif italic'>
                            Farmácia Nobre Vida
                        </h2>
                        <p className='text-xl font-serif italic'>
                            O melhor amigo da sua saúde
                        </p>

                        <div className="flex justify-around gap-4">
                            <div className='rounded text-white 
                                            border-black border-solid border-2 py-2 px-4'
                                >
                                Compre aqui
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center ">
                        <img
                            src="https://static.vecteezy.com/system/resources/previews/068/161/852/non_2x/pharmacy-icon-blue-plus-logo-flower-free-png.png"
                            alt="Imagem Página Home"
                            className='w-2/3'
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home