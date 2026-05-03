<?php

namespace App\Http\Controllers;

use App\Models\Meeting;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Validator;

class MeetingController extends Controller
{
    public function index(Request $request): Response
    {
        $request->validate([
            'start_date_filter' => 'nullable|date',
            'end_date_filter' => 'nullable|date|after_or_equal:start_date_filter',
        ]);

        $query = Meeting::with(['user', 'room'])->latest();

        if ($request->filled('start_date_filter') && $request->filled('end_date_filter')) {
            $query->whereBetween('start_time', [$request->start_date_filter, $request->end_date_filter]);
        }

        $meetings = $query->get()->map(function ($meeting) {
            $userTimezone = 'Asia/Makassar';
            $now = Carbon::now($userTimezone);
            $start = $meeting->start_time->setTimezone($userTimezone);
            $end = $meeting->end_time->setTimezone($userTimezone);
            
            $status = 'Belum Berlangsung';
            if ($now->between($start, $end)) {
                $status = 'Sedang Berlangsung';
            } elseif ($now->isAfter($end)) {
                $status = 'Telah Berlangsung';
            }

            $locationName = 'N/A';
            if ($meeting->location_type === 'online') {
                $locationName = 'Online';
            } elseif ($meeting->location_type === 'offline') {
                $locationName = $meeting->room ? $meeting->room->name : $meeting->location;
            }

            return [
                'id' => $meeting->id, 'title' => $meeting->title,
                'start' => $meeting->start_time->toIso8601String(), 'end' => $meeting->end_time->toIso8601String(),
                'description' => $meeting->description, 'status' => $status,
                'location' => $locationName, 'organizer' => $meeting->user->name,
                'location_type' => $meeting->location_type, 'link' => $meeting->link,
            ];
        });

        return Inertia::render('Meetings/Index', [
            'meetings' => $meetings,
            'filters' => $request->only(['start_date_filter', 'end_date_filter']),
        ]);
    }

    public function manage(): Response
    {
        return Inertia::render('Meetings/Manage', [
            'meetings' => Meeting::with(['user', 'room'])->latest()->paginate(10),
            'rooms' => Room::all(['id', 'name']),
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('Meetings/Create', [
            'rooms' => Room::all(['id', 'name']),
            'preselected_room_id' => $request->query('room'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $input = $request->all();
        $input['start_time'] = Carbon::parse($input['start_time'], 'Asia/Makassar')->utc();
        $input['end_time'] = Carbon::parse($input['end_time'], 'Asia/Makassar')->utc();

        $validator = Validator::make($input, [
            'title' => 'required|string|max:255', 'description' => 'nullable|string',
            'start_time' => 'required|date', 'end_time' => 'required|date|after:start_time',
            'location_type' => 'required|in:online,offline', 'room_id' => 'nullable|exists:rooms,id',
            'link' => 'nullable|url|required_if:location_type,online',
        ]);

        $validator->sometimes('location', 'required|string|max:255', function ($input) {
            return $input['location_type'] === 'offline' && empty($input['room_id']);
        });

        $validated = $validator->validate();

        if ($validated['location_type'] === 'online') {
            $validated['room_id'] = null;
            $validated['location'] = null;
        } else {
            $validated['link'] = null;
        }

        $request->user()->meetings()->create($validated);
        
        if ($request->has('preselected_room_id') && !empty($validated['room_id'])) {
            return redirect(route('rooms.show', $validated['room_id']));
        }
        
        return redirect(route('meetings.index'));
    }

    public function update(Request $request, Meeting $meeting): RedirectResponse
    {
        $input = $request->all();
        $input['start_time'] = Carbon::parse($input['start_time'], 'Asia/Makassar')->utc();
        $input['end_time'] = Carbon::parse($input['end_time'], 'Asia/Makassar')->utc();
        
        $validator = Validator::make($input, [
            'title' => 'required|string|max:255', 'description' => 'nullable|string',
            'start_time' => 'required|date', 'end_time' => 'required|date|after:start_time',
            'location_type' => 'required|in:online,offline', 'room_id' => 'nullable|exists:rooms,id',
            'link' => 'nullable|url|required_if:location_type,online',
        ]);

        $validator->sometimes('location', 'required|string|max:255', function ($input) {
            return $input['location_type'] === 'offline' && empty($input['room_id']);
        });
        
        $validated = $validator->validate();

        if ($validated['location_type'] === 'online') {
            $validated['room_id'] = null;
            $validated['location'] = null;
        } else {
            $validated['link'] = null;
        }
        
        $meeting->update($validated);
        return back();
    }
        
    public function destroy(Meeting $meeting): RedirectResponse
    {
        $meeting->delete();
        return back();
    }
}