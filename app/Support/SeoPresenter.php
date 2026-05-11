<?php

namespace App\Support;

use App\Models\SeoPage;
use App\Models\SiteSetting;

class SeoPresenter
{
    /**
     * @return array{title: string, description: string|null, og_title: string|null, og_description: string|null, og_image: string|null}
     */
    public static function forPage(string $pageKey, string $fallbackTitle, ?string $fallbackDescription = null): array
    {
        $seo = SeoPage::query()->where('page_key', $pageKey)->first();

        $siteName = SiteSetting::getValue('hospital_name', config('app.name', 'Mousumi Eye Hospital'));

        $title = $seo?->meta_title ?: $fallbackTitle;
        if (! str_contains(strtolower($title), strtolower($siteName))) {
            $title = $title.' | '.$siteName;
        }

        return [
            'title' => $title,
            'description' => $seo?->meta_description ?? $fallbackDescription,
            'og_title' => $seo?->og_title ?? $title,
            'og_description' => $seo?->og_description ?? ($seo?->meta_description ?? $fallbackDescription),
            'og_image' => Media::url($seo?->og_image_path),
        ];
    }
}
