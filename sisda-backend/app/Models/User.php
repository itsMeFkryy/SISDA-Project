<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;
    protected $fillable = [
        'name',
        'email',
        'password',
        'role_id', 
        'photo_url',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function alumniProfile()
    {
        return $this->hasOne(AlumniProfile::class);
    }


    public function connectionsSent() {
        return $this->hasMany(Connection::class, 'requester_id');
        }

    public function connectionsReceived() {
        return $this->hasMany(Connection::class, 'target_id');
    }
}