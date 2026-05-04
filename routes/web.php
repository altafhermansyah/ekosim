<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/', function () {
    // 1. Ambil data dari database
    $questions = DB::table('questions')->get();
    $quizData = [];

    foreach ($questions as $q) {
        $options = DB::table('options')->where('q_id', $q->id)->get();
        $optionTexts = [];
        $correctIndex = 0;

        foreach ($options as $index => $opt) {
            $optionTexts[] = $opt->option_text;
            if ($opt->is_correct) {
                $correctIndex = $index;
            }
        }

        $quizData[] = [
            'question' => $q->question_text,
            'options'  => $optionTexts,
            'correct'  => $correctIndex,
            'explanation' => $q->explanation
        ];
    }

    return view('ekosim', [
        'quizData' => $quizData
    ]);
});
