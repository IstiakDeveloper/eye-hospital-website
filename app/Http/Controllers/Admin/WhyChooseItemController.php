<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\WhyChooseItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WhyChooseItemController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/why-choose/index', [
            'items' => WhyChooseItem::query()->orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/why-choose/form', [
            'item' => null,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['is_published'] = $request->boolean('is_published');
        WhyChooseItem::query()->create($data);

        return redirect()->route('admin.why-choose.index')->with('success', 'Item created.');
    }

    public function edit(WhyChooseItem $why_choose_item): Response
    {
        return Inertia::render('admin/why-choose/form', [
            'item' => $why_choose_item,
        ]);
    }

    public function update(Request $request, WhyChooseItem $why_choose_item): RedirectResponse
    {
        $data = $this->validated($request);
        $data['is_published'] = $request->boolean('is_published');
        $why_choose_item->update($data);

        return redirect()->route('admin.why-choose.index')->with('success', 'Item updated.');
    }

    public function destroy(WhyChooseItem $why_choose_item): RedirectResponse
    {
        $why_choose_item->delete();

        return redirect()->route('admin.why-choose.index')->with('success', 'Item deleted.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'icon' => ['required', 'string', 'max:100'],
            'sort_order' => ['required', 'integer', 'min:0'],
        ]);
    }
}
