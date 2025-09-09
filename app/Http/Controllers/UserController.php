<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;


class UserController extends Controller
{
    public function index()
    {
        return User::all();
    }

    public function show(int $id)
    {
        return User::findOrFail($id);
    }


    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:50'],
            'user' => ['required', 'string', 'unique:users,user'],
            'email' => ['required', 'string', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048']
        ]);

        $photoPath = $request->hasfile('photo')
            ? $request->file('photo')->store('photos', 'public')
            : null;

        $user = User::create([
            'name' => $data['name'],
            'user' => $data['user'],
            'email' => $data['email'],
            'password' => $data['password'],
            'profile_photo' => $photoPath,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
            'photo_url' => $photoPath ? Storage::url($photoPath) : null,
            'message' => 'User registered successfully'
        ], 201);

    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'user' => 'required|string',
            'password' => 'required|string',
            'remember' => 'boolean'
        ]);

        if (Auth::attempt($credentials)) {
            $user = Auth::user();

            $expiration = $request->boolean('remember') ?
                now()->addDays(30) : now()->addDay();

            $token = $user->createToken('auth_token', ['*'], $expiration)->plainTextToken;



            return response()->json([
                'user' => $user,
                'token' => $token,
                'message' => 'sucesso no login'
            ]);
        }

        return response()->json([
            'message' => 'Invalid credentials'
        ], 401);

    }

    public function update(Request $request)
    {
        $user = $request->user();

        $data = $request->validate([
            'name' => ['required', 'string', 'max:50'],
            'email' => ['required', 'string'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048']
        ]);

        if ($request->hasFile('photo')) {
            if ($user->profile_photo && Storage::disk('public')->exists($user->profile_photo)) {
                Storage::disk('public')->delete($user->profile_photo);
            }
            $user->profile_photo = $request->file('photo')->store('photos', 'public');
        }

        $user->name = $data['name'];
        $user->email = $data['email'];
        $user->save();

        return response()->json([
            'user' => $user,
            'photo' => $user->profile_photo ? Storage::url($user->profile_photo) : null,
            'message' => 'usuário atualizado'
        ]);
    }

    public function destroy(Request $request)
    {
        $user = $request->user();
        $user->tokens()->Delete();
        $user->delete();
        return response()->json(['message', 'Exitô ao deletar o usuário']);

    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout com sucessor'
        ]);
    }


}
