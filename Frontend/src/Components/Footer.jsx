import React from 'react';
import { FaInstagram, FaFacebookF, FaXTwitter } from 'react-icons/fa6';
import { SiTiktok } from 'react-icons/si';

const Footer = () => {
  return (
    <div className='bg-black text-white mt-20 overflow-x-hidden'>
      <div className='grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-10 px-5 py-10 lg:px-20'>

        {/* About Section */}
        <div className='w-full max-w-md flex flex-col gap-5'>
          <h1
            className='font-semibold text-sm'
            style={{ fontFamily: 'Michroma, sans-serif', fontWeight: '450' }}
          >
            ABOUT PRIME
          </h1>
          <p className='text-[13px] font-light'>
            PRIME was created for those that strive for iconic. To fill the void where bold, in-your-face flavour meets legendary experiences. Intense and refreshing, PRIME is an ultimate quencher to conquer your day. We're confident you'll love it as much as we do.
          </p>
          <p className='text-[13px] font-light'>Humbly, the PRIME team.</p>

          <div className='flex gap-4 text-xl mt-3'>
            <FaInstagram />
            <FaFacebookF />
            <FaXTwitter />
            <SiTiktok />
          </div>
        </div>

        {/* Links Section 1 */}
        <div className='font-semibold text-[13px]' style={{ fontFamily: 'Michroma, sans-serif', fontWeight: '450' }}>
          <p className='mb-2'>ICE HYDRATION</p>
          <p className='mb-2'>HYDRATION</p>
          <p className='mb-2'>ENERGY</p>
        </div>

        {/* Links Section 2 */}
        <div className='font-semibold text-[13px]' style={{ fontFamily: 'Michroma, sans-serif', fontWeight: '450' }}>
          <p className='mb-2'>ABOUT PRIME</p>
          <p className='mb-2'>TEAM + ATHLETES</p>
          <p className='mb-2'>CREATORS</p>
          <p className='mb-2'>ARTISTS</p>
        </div>

        {/* Links Section 3 */}
        <div className='font-semibold text-[13px] space-y-2' style={{ fontFamily: 'Michroma, sans-serif', fontWeight: '450' }}>
          <p>TERMS OF SERVICE</p>
          <p>PRIVACY POLICY</p>
          <p>TERMS AND CONDITIONS OF SALE OF PRODUCTS</p>
          <p>RETURN AND CANCELLATION REQUEST POLICY</p>
          <p>WHERE TO BUY</p>
          <p>CONTACT US</p>
          <p>FAQS</p>
        </div>

        {/* Newsletter Section */}
        <div className='lg:col-span-4 flex flex-col gap-3 mt-10'>
          <h1
            className='font-semibold text-sm'
            style={{ fontFamily: 'Michroma, sans-serif', fontWeight: '450' }}
          >
            NEWSLETTER
          </h1>

          <p className='text-[13px] font-light'>
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>

          <input
            type='email'
            placeholder='Enter your email'
            className='border bg-white text-gray-700 text-sm rounded p-3 w-full max-w-md'
          />

          <p className='text-[11px] text-gray-300'>
            By subscribing, you consent to receive marketing communications from PRIME using the provided email address and phone number. Consent to receive marketing is not required for purchase. Standard data and messaging rates may apply. Message frequency varies. You can opt-out at any time by contacting us or by replying STOP to one of our SMS messages. See our Privacy Policy for details.
          </p>

          <button className='border py-3 px-9 w-max'>SUBSCRIBE</button>
        </div>
      </div>

      <p className='flex justify-center text-gray-400 text-sm'>designed and developed by © Mohammed Iqbal 2025</p>
    </div>
  );
};

export default Footer;
