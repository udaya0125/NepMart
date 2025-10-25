import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const handleGoogleSignup = () => {
        console.log('Continue with Google clicked');
    };

    return (
        <>
            <Head title="Register" />
            
            <div 
                className=" flex items-center justify-center p-4"
                style={{
                    backgroundImage: "url('https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="w-full max-w-md">
                    <div className="bg-gray-200/30 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative overflow-hidden">
                        {/* Subtle gradient overlay for enhanced glass effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 -z-10"></div>
                        
                        {/* Header */}
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/20">
                                <User className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-md">Create Account</h2>
                            <p className="text-white/80">Join us today</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={submit} className="flex flex-col gap-5 overflow-y-auto">
                            {/* Name field */}
                            <div>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        autoComplete="name"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-300 drop-shadow">{errors.name}</p>
                                )}
                            </div>

                            {/* Email field */}
                            <div>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        autoComplete="username"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-300 drop-shadow">{errors.email}</p>
                                )}
                            </div>

                            {/* Password field */}
                            <div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        id="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        autoComplete="new-password"
                                        required
                                        className="w-full pl-12 pr-14 py-4 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
                                        placeholder="Create a password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-200"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-300 drop-shadow">{errors.password}</p>
                                )}
                            </div>

                            {/* Confirm Password field */}
                            <div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70" />
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="password_confirmation"
                                        id="password_confirmation"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        autoComplete="new-password"
                                        required
                                        className="w-full pl-12 pr-14 py-4 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
                                        placeholder="Confirm your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-200"
                                    >
                                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-2 text-sm text-red-300 drop-shadow">{errors.password_confirmation}</p>
                                )}
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-gradient-to-r from-purple-500/90 to-pink-500/90 hover:from-purple-600/90 hover:to-pink-600/90 disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 shadow-lg disabled:hover:scale-100 disabled:cursor-not-allowed backdrop-blur-sm border border-white/20"
                            >
                                {processing ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Creating Account...</span>
                                    </div>
                                ) : (
                                    'Register'
                                )}
                            </button>

                            {/* Divider */}
                            <div className="relative flex items-center justify-center">
                                <div className="border-t border-white/20 w-full"></div>
                                <span className="bg-transparent px-3 text-sm text-white/70">or</span>
                                <div className="border-t border-white/20 w-full"></div>
                            </div>

                            {/* Google signup button */}
                            <button
                                type="button"
                                onClick={handleGoogleSignup}
                                className="w-full bg-white/90 hover:bg-white text-gray-800 font-semibold py-3 px-6 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 shadow-lg flex items-center justify-center space-x-2 border border-white/30"
                            >
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                </svg>
                                <span>Continue with Google</span>
                            </button>
                        </form>

                        {/* Login link */}
                        <div className="mt-8 text-center">
                            <p className="text-white/80">
                                Already have an account?{' '}
                                <Link
                                    href={route('login')}
                                    className="text-white hover:text-purple-200 font-semibold transition-colors duration-200"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}


// import { useState } from "react";
// import { Eye, EyeOff, Mail, Lock, User, X } from "lucide-react";
// import InputError from "@/Components/InputError";
// import GuestLayout from "@/Layouts/GuestLayout";
// import { Head, Link, useForm } from "@inertiajs/react";

// export default function Register() {
//     const { data, setData, post, processing, errors, reset } = useForm({
//         name: "",
//         email: "",
//         password: "",
//         password_confirmation: "",
//     });

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//     const submit = (e) => {
//         e.preventDefault();

//         post(route("register"), {
//             onFinish: () => reset("password", "password_confirmation"),
//         });
//     };

//     const handleGoogleSignup = () => {
//         console.log("Continue with Google clicked");
//     };

//     return (
//         <>
//             <Head title="Register" />

//             {/* Popup/Modal Overlay */}
//             <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                 {/* Modal Container */}
//                 <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-auto">
//                     {/* Close Button */}
//                     <div className="flex justify-end p-4">
//                         <Link 
//                             href={route("login")}
//                             className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
//                         >
//                             <X className="w-6 h-6" />
//                         </Link>
//                     </div>

//                     {/* Content */}
//                     <div className="px-8 pb-8">
//                         {/* Header */}
//                         <div className="text-center mb-8">
//                             <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
//                                 <User className="w-8 h-8 text-white" />
//                             </div>
//                             <h2 className="text-2xl font-bold text-gray-900 mb-2">
//                                 Create Account
//                             </h2>
//                             <p className="text-gray-600">Join us today</p>
//                         </div>

//                         {/* Form */}
//                         <form onSubmit={submit} className="space-y-4">
//                             {/* Name field */}
//                             <div>
//                                 <div className="relative">
//                                     <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                     <input
//                                         type="text"
//                                         name="name"
//                                         id="name"
//                                         value={data.name}
//                                         onChange={(e) =>
//                                             setData("name", e.target.value)
//                                         }
//                                         autoComplete="name"
//                                         required
//                                         className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                                         placeholder="Enter your full name"
//                                     />
//                                 </div>
//                                 <InputError message={errors.name} className="mt-1" />
//                             </div>

//                             {/* Email field */}
//                             <div>
//                                 <div className="relative">
//                                     <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                     <input
//                                         type="email"
//                                         name="email"
//                                         id="email"
//                                         value={data.email}
//                                         onChange={(e) =>
//                                             setData("email", e.target.value)
//                                         }
//                                         autoComplete="username"
//                                         required
//                                         className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                                         placeholder="Enter your email"
//                                     />
//                                 </div>
//                                 <InputError message={errors.email} className="mt-1" />
//                             </div>

//                             {/* Password field */}
//                             <div>
//                                 <div className="relative">
//                                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                     <input
//                                         type={
//                                             showPassword ? "text" : "password"
//                                         }
//                                         name="password"
//                                         id="password"
//                                         value={data.password}
//                                         onChange={(e) =>
//                                             setData("password", e.target.value)
//                                         }
//                                         autoComplete="new-password"
//                                         required
//                                         className="w-full pl-10 pr-12 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                                         placeholder="Create a password"
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={() =>
//                                             setShowPassword(!showPassword)
//                                         }
//                                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
//                                     >
//                                         {showPassword ? (
//                                             <EyeOff className="w-5 h-5" />
//                                         ) : (
//                                             <Eye className="w-5 h-5" />
//                                         )}
//                                     </button>
//                                 </div>
//                                 <InputError message={errors.password} className="mt-1" />
//                             </div>

//                             {/* Confirm Password field */}
//                             <div>
//                                 <div className="relative">
//                                     <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//                                     <input
//                                         type={
//                                             showConfirmPassword
//                                                 ? "text"
//                                                 : "password"
//                                         }
//                                         name="password_confirmation"
//                                         id="password_confirmation"
//                                         value={data.password_confirmation}
//                                         onChange={(e) =>
//                                             setData(
//                                                 "password_confirmation",
//                                                 e.target.value
//                                             )
//                                         }
//                                         autoComplete="new-password"
//                                         required
//                                         className="w-full pl-10 pr-12 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
//                                         placeholder="Confirm your password"
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={() =>
//                                             setShowConfirmPassword(
//                                                 !showConfirmPassword
//                                             )
//                                         }
//                                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
//                                     >
//                                         {showConfirmPassword ? (
//                                             <EyeOff className="w-5 h-5" />
//                                         ) : (
//                                             <Eye className="w-5 h-5" />
//                                         )}
//                                     </button>
//                                 </div>
//                                 <InputError message={errors.password_confirmation} className="mt-1" />
//                             </div>

//                             {/* Submit button */}
//                             <button
//                                 type="submit"
//                                 disabled={processing}
//                                 className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 shadow-lg disabled:hover:scale-100 disabled:cursor-not-allowed"
//                             >
//                                 {processing ? (
//                                     <div className="flex items-center justify-center space-x-2">
//                                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//                                         <span>Creating Account...</span>
//                                     </div>
//                                 ) : (
//                                     "Register"
//                                 )}
//                             </button>

//                             {/* Divider */}
//                             <div className="relative flex items-center justify-center my-6">
//                                 <div className="border-t border-gray-300 w-full"></div>
//                                 <span className="bg-white px-3 text-sm text-gray-500">
//                                     or
//                                 </span>
//                                 <div className="border-t border-gray-300 w-full"></div>
//                             </div>

//                             {/* Google signup button */}
//                             <button
//                                 type="button"
//                                 onClick={handleGoogleSignup}
//                                 className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 shadow border border-gray-300 flex items-center justify-center space-x-3"
//                             >
//                                 <svg className="w-5 h-5" viewBox="0 0 24 24">
//                                     <path
//                                         fill="#4285F4"
//                                         d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                                     />
//                                     <path
//                                         fill="#34A853"
//                                         d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                                     />
//                                     <path
//                                         fill="#FBBC05"
//                                         d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
//                                     />
//                                     <path
//                                         fill="#EA4335"
//                                         d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                                     />
//                                 </svg>
//                                 <span>Continue with Google</span>
//                             </button>
//                         </form>

//                         {/* Login link */}
//                         <div className="mt-6 text-center">
//                             <p className="text-gray-600">
//                                 Already have an account?{" "}
//                                 <Link
//                                     href={route("login")}
//                                     className="text-purple-600 hover:text-purple-700 font-semibold transition-colors duration-200"
//                                 >
//                                     Sign In
//                                 </Link>
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }