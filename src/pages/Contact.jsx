
import React from 'react'


const Contact = () => {
  return (
    <>
     

      <div className='w-full px-4 sm:px-6 lg:px-8 mt-24 sm:mt-28'>
        <div className='w-full max-w-[600px] mx-auto bg-pink-950 p-4 sm:p-6 md:p-8 rounded-2xl text-white'>

          <h2 className='text-xl sm:text-2xl font-bold mb-2'>
            Xabar qoldiring
          </h2>

          <p className='text-sm sm:text-base mb-6'>
            Siz bilan tez orada bog'lanamiz.
          </p>

          <form className='flex flex-col gap-4 sm:gap-5'>

            <div className='w-full'>
              <label className='block mb-1'>
                Ismingiz
              </label>

              <input
                type='text'
                placeholder='Ismingizni kiriting'
                className='w-full min-w-0 bg-[#44403c] px-4 py-3 sm:py-4 rounded-md outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500'
              />
            </div>

            <div className='w-full'>
              <label className='block mb-1'>
                Telefon raqamingiz
              </label>

              <input
                type='tel'
                placeholder='+998 __ ___ __ __'
                className='w-full min-w-0 bg-[#44403c] px-4 py-3 sm:py-4 rounded-md outline-none text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500'
              />
            </div>

            <div className='w-full'>
              <label className='block mb-1'>
                Xizmat turi
              </label>

              <select
                className='w-full min-w-0 bg-[#44403c] px-4 py-3 sm:py-4 rounded-md outline-none text-white cursor-pointer focus:ring-2 focus:ring-gray-500'
              >
                <option value=''>Mebel turini tanlang</option>
                <option>Kreslo</option>
                <option>Stol</option>
                <option>Krovat</option>
                <option>Shkaf</option>
                <option>Buyurtma asosida</option>
              </select>
            </div>

            <button
              type='submit'
              className='w-full bg-[#d6a84f] hover:bg-[#bd913e] text-black font-semibold py-3 sm:py-4 rounded-md transition duration-300'
            >
              Xabar yuborish
            </button>

          </form>
        </div>
      </div>
    </>
  )
}

export default Contact
