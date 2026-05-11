<?php

use App\Http\Controllers\Admin\AppointmentController as AdminAppointmentController;
use App\Http\Controllers\Admin\BlogPostController as AdminBlogPostController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DoctorController as AdminDoctorController;
use App\Http\Controllers\Admin\GalleryItemController;
use App\Http\Controllers\Admin\HomepageSettingsController;
use App\Http\Controllers\Admin\SeoPageController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\StaticPageController;
use App\Http\Controllers\Admin\TestimonialController as AdminTestimonialController;
use App\Http\Controllers\Admin\WebsiteSettingsController;
use App\Http\Controllers\Admin\WhyChooseItemController;
use App\Http\Controllers\Api\AppointmentApiController;
use App\Http\Controllers\Api\ContactApiController;
use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\AppointmentPageController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\ContactPageController;
use App\Http\Controllers\Public\DoctorController;
use App\Http\Controllers\Public\GalleryController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\LegalPageController;
use App\Http\Controllers\Public\ServiceController;
use App\Http\Controllers\Public\TestimonialPageController;
use App\Http\Controllers\RobotsController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Route;

Route::get('/robots.txt', RobotsController::class)->name('robots');
Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

Route::get('storage-link', function () {
    Artisan::call('storage:link', ['--force' => true]);

    return response()->json([
        'ok' => true,
        'command' => 'storage:link',
        'output' => trim(Artisan::output()) ?: '(no output)',
    ]);
})->name('deploy.storage-link');

Route::get('migrate', function () {
    Artisan::call('migrate', ['--force' => true]);

    return response()->json([
        'ok' => true,
        'command' => 'migrate',
        'output' => trim(Artisan::output()) ?: '(no output)',
    ]);
})->name('deploy.migrate');

Route::post('/api/v1/appointments', [AppointmentApiController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('api.appointments.store');

Route::post('/api/v1/contact', [ContactApiController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('api.contact.store');

Route::get('/', HomeController::class)->name('home');
Route::get('/about', AboutController::class)->name('about');
Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
Route::get('/services/{service:slug}', [ServiceController::class, 'show'])->name('services.show');
Route::get('/doctors', [DoctorController::class, 'index'])->name('doctors.index');
Route::get('/doctors/{doctor:slug}', [DoctorController::class, 'show'])->name('doctors.show');
Route::get('/gallery', GalleryController::class)->name('gallery');
Route::get('/appointment', AppointmentPageController::class)->name('appointment');
Route::get('/testimonials', TestimonialPageController::class)->name('testimonials');
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{post:slug}', [BlogController::class, 'show'])->name('blog.show');
Route::get('/contact', ContactPageController::class)->name('contact');
Route::get('/privacy-policy', [LegalPageController::class, 'privacy'])->name('privacy');
Route::get('/terms-and-conditions', [LegalPageController::class, 'terms'])->name('terms');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::redirect('/dashboard', '/admin/dashboard')->name('dashboard');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::resource('services', AdminServiceController::class)->except(['show']);
    Route::resource('doctors', AdminDoctorController::class)->except(['show']);
    Route::resource('testimonials', AdminTestimonialController::class)->except(['show']);
    Route::resource('blog-posts', AdminBlogPostController::class)->except(['show']);
    Route::resource('appointments', AdminAppointmentController::class)->only(['index', 'edit', 'update', 'destroy']);
    Route::resource('contact-messages', AdminContactMessageController::class)->only(['index', 'show', 'destroy']);
    Route::resource('gallery-items', GalleryItemController::class)->except(['show']);
    Route::resource('why-choose-items', WhyChooseItemController::class)->except(['show']);

    Route::get('settings/homepage', [HomepageSettingsController::class, 'edit'])->name('settings.homepage.edit');
    Route::put('settings/homepage', [HomepageSettingsController::class, 'update'])->name('settings.homepage.update');

    Route::get('settings/website', [WebsiteSettingsController::class, 'edit'])->name('settings.website.edit');
    Route::put('settings/website', [WebsiteSettingsController::class, 'update'])->name('settings.website.update');

    Route::get('seo', [SeoPageController::class, 'index'])->name('seo.index');
    Route::get('seo/{seo_page}/edit', [SeoPageController::class, 'edit'])->name('seo.edit');
    Route::put('seo/{seo_page}', [SeoPageController::class, 'update'])->name('seo.update');

    Route::get('static-pages/{slug}/edit', [StaticPageController::class, 'edit'])->name('static-pages.edit');
    Route::put('static-pages/{slug}', [StaticPageController::class, 'update'])->name('static-pages.update');
});

require __DIR__.'/settings.php';
