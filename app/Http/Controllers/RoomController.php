<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;

class RoomController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Rooms/Index', [
            'rooms' => Room::withCount('meetings')->latest()->get(),
        ]);
    }

    public function show(Room $room): Response
    {
        return Inertia::render('Rooms/Show', [
            'room' => $room,
            'meetings' => $room->meetings()->with('user')->latest()->get(),
            'allRooms' => Room::all(['id', 'name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Rooms/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'capacity' => 'nullable|integer|min:1', // Diubah menjadi nullable
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:20480',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('rooms', 'public');
        }

        Room::create($validated);
        return redirect(route('rooms.index'));
    }

    public function edit(Room $room): Response
    {
        return Inertia::render('Rooms/Edit', ['room' => $room]);
    }

    public function update(Request $request, Room $room): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'capacity' => 'nullable|integer|min:1', // Diubah menjadi nullable
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:20480',
        ]);

        $room->update($request->only('name', 'location', 'capacity'));

        if ($request->hasFile('image')) {
            if ($room->image) {
                Storage::disk('public')->delete($room->image);
            }
            $room->image = $request->file('image')->store('rooms', 'public');
            $room->save();
        }

        return redirect(route('rooms.index'));
    }

    public function destroy(Room $room): RedirectResponse
    {
        if ($room->image) {
            Storage::disk('public')->delete($room->image);
        }
        $room->delete();
        return redirect(route('rooms.index'));
    }
}