<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_student_tracker_is_available_to_students(): void
    {
        $response = $this->get('/');

        $response
            ->assertOk()
            ->assertSee('Student Task Tracker')
            ->assertSee('Papan tugas')
            ->assertSee('Planner kuliah')
            ->assertSee('Ruang riset')
            ->assertSee('Data tersimpan di browser ini.');
    }
}
