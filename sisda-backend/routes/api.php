<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController; 
use App\Http\Controllers\Api\MainController; 
use App\Http\Controllers\Api\AlumniController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\ForumController;
use App\Http\Controllers\Api\StatsController;


Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::get('/alumni', [AlumniController::class, 'index']);      
Route::get('/map-data', [AlumniController::class, 'getMapData']); 
Route::get('/news', [NewsController::class, 'index']);         
Route::get('/news/{id}', [NewsController::class, 'show']);      
Route::get('/stats', [StatsController::class, 'index']);        

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::post('/alumni', [AlumniController::class, 'store']); 
    Route::get('/alumni/{id}', [AlumniController::class, 'show']); 
    Route::post('/profile', [AlumniController::class, 'updateProfile']); 

    Route::get('/forums', [ForumController::class, 'index']); 
    Route::post('/forums', [ForumController::class, 'store']);
    Route::post('/forums/{id}/like', [ForumController::class, 'toggleLike']);
    Route::post('/forums/{id}/comments', [ForumController::class, 'storeComment']);
    Route::get('/users/suggestions', [ForumController::class, 'suggestions']); 

    Route::post('/news', [NewsController::class, 'store']);
    Route::put('/news/{id}', [NewsController::class, 'update']);
    Route::delete('/news/{id}', [NewsController::class, 'destroy']);
});