import React from 'react'
import Header from '../companents/Header'

const Contact = () => {
  return (
    <div className='mt-[100px]'>
        
        <div class="max-w-[600px] mx-auto bg-pink-950 p-6 rounded-2xl text-white w-[600px] ">


        <h2 class="text-2xl font-bold mb-2">
          Xabar qoldiring
        </h2>

        <p class="text-base mb-6">
          Siz bilan tez orada bog'lanamiz.
        </p>

        <form class="flex flex-col gap-5">


          <div>
            <label class="block mb-1">
              Ismingiz
            </label>

            <input
              type="text"
              placeholder="Ismingizni kiriting"
              class="w-full bg-[#44403c] px-4 py-4 rounded-md outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500"
            />
          </div>


          <div>
            <label class="block mb-1">
              Telefon raqamingiz
            </label>

            <input
              type="tel"
              placeholder="+998 __ ___ __ __"
              class="w-full bg-[#44403c] px-4 py-4 rounded-md outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500"
            />
          </div>


          <div>
            <label class="block mb-1">
              Xizmat turi
            </label>

            <select
              class="w-full bg-[#44403c] px-4 py-4 rounded-md outline-none text-white cursor-pointer focus:ring-2 focus:ring-gray-500"
            >
              <option value="">Mebel turini tanlang</option>
              <option></option>
              <option>Kreslo</option>
              <option>Stol</option>
              <option>Krovat</option>
              <option>Shkaf</option>
              <option>Buyurtma asosida</option>
            </select>
          </div>


          <button
            type="submit"
            class="w-full bg-[#d6a84f] hover:bg-[#bd913e] text-black font-semibold py-4 rounded-md transition duration-300"
          >
            Xabar yuborish
          </button>

        </form>
      </div>
    </div>
  )
}

export default Contact