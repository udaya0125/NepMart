<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// FOR THE MAIN PAGES

Route::get('/',function(){
    return Inertia::render('HomePages/Home');
});

Route::get('/products/{slug}',function(){
    return Inertia::render('MainPages/ProductsPage');
});

Route::get('/category',function(){
    return Inertia::render('MainPages/Categories');
});

Route::get('/gallery',function(){
    return Inertia::render('MainPages/GalleryPage');
});

Route::get('/contact-us',function(){
    return Inertia::render('MainPages/ContactUs');
});

Route::get('/privacy-policy',function(){
    return Inertia::render('MainPages/PrivacyPolicy');
});

Route::get('/blog',function(){
    return Inertia::render('MainPages/BlogPage');
});

Route::get('/blog-details/{slug}',function(){
    return Inertia::render('DetailsPage/BlogDetails');
});


Route::get('/cart',function(){
    return Inertia::render('ShoppingPages/CardPage');
});


Route::get('/check-out',function(){
    return Inertia::render('ShoppingPages/CheckOutPage');
});

require __DIR__.'/auth.php';
