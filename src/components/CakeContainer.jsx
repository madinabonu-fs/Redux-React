import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { buyCake, addCake, buyIceCream, addIceCream } from "../redux/cake/cakeActions";
import { use } from "react";

function CakeContainer() {
    const numOfCakes = useSelector(state => state.cake.numOfCakes)
    const numOfIcecreams = useSelector(state => state.iceCream.numOfIcecreams)
    const dispatch = useDispatch()

    return(
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50 to-sky-50 flex flex-col items-center justify-center p-6 font-sans">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                    Sweet Redux Shop 🍰
                </h1>
                <p className="text-slate-500 mt-2">
                    Real-time sweets warehouse management
                </p>

            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-rose-100 p-8 flex flex-col items-center transition hover:shadow-2xl">
                    <div className="w-20 h-20 bg-rose-100 rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-inner">
                        🎂

                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Cakes</h2>

                    <div className="my-6 text-center">
                        <span className="text-5xl font-black text-rose-500">
                            {numOfCakes}

                        </span>
                        <span className="block text-xs uppercase tracking-widest text-slate-400 mt-1">
                            in stock

                        </span>

                    </div>

                    <div className="flex gap-3 w-full">
                        <button onClick={() => dispatch(buyCake())} disabled={numOfCakes === 0} className="flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-rose-500 hover:bg-rose-600 active:scale-95 transition disabled:opacity-40 disabled:pointer-events-none shadow-rose-200 cursor-pointer">
                            - Buy
                            
                        </button>
                        <button onClick={() => dispatch(addCake())} className="flex-1 py-3 px-4 rounded-xl font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 active:scale-95 transition border border-rose-200 cursor-pointer">
                            + Bake

                        </button>

                    </div>
                </div>

                <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-sky-100 p-8 flex flex-col items-center transition hover:shadow-2xl">
                    <div className="w-20 h-20 bg-sky-100 rounded-2xl flex items-center justify-center justify-center text-4xl mb-4 shadow-inner">
                        🍦

                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Ice Cream</h2>

                    <div className="my-6 text-center">
                        <span className="text-5xl font-black text-sky-500">
                            {numOfIcecreams}

                        </span>
                        <span className="block text-xs uppercase tracking-widest text-slate-400 mt-1">
                            in stock

                        </span>

                    </div>

                    <div className="flex gap-3 w-full">
                        <button onClick={() => dispatch(buyIceCream())} disabled={numOfIcecreams === 0} className="flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-sky-500 hover:bg-sky-600 active:scale-95 transition disabled:pointer-events-none shadow-md shadow-sky-200 cursor-pointer">
                            - Buy

                        </button>
                        <button onClick={() => dispatch(addIceCream())} className="flex-1 py-3 px-4 rounded-xl font-semibold text-sky-600 bg-sky-50 hover:bg-sky-100 active:scale-95 transition border border-sky-200 cursor-pointer">
                            + Add

                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CakeContainer