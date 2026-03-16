#!/usr/bin/env node

/**
 * Audio Generation Script
 * 
 * This script generates audio using edge-tts or Web Speech API.
 * In production, you can use edge-tts for higher quality offline TTS.
 * 
 * Usage: node scripts/generate-audio.js
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

const DATA_DIR = path.join(__dirname, '..', 'data');
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'audio');

// Ensure audio directory exists
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

// Read all day data files
const dataFiles = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));

console.log('🔊 Audio Generation Script');
console.log('==========================\n');

async function generateAudio(text, outputPath) {
  // Check if edge-tts is available
  try {
    // Using edge-tts Python package
    const command = `edge-tts --text "${text.replace(/"/g, '\\"')}" --write-media "${outputPath}" --voice "en-US-AriaNeural"`;
    await execAsync(command);
    return true;
  } catch (error) {
    console.log(`     ⚠️  edge-tts not available or failed: ${error.message}`);
    return false;
  }
}

async function processDay(dayData) {
  const dayNum = String(dayData.day).padStart(3, '0');
  
  console.log(`📅 Processing Day ${dayData.day}: ${dayData.theme}`);
  
  for (const sentence of dayData.sentences) {
    const audioName = `day-${dayNum}-sentence-${sentence.id}.mp3`;
    const audioPath = path.join(AUDIO_DIR, audioName);
    
    // Skip if already exists
    if (fs.existsSync(audioPath)) {
      console.log(`  ⏭️  Skipping (exists): ${audioName}`);
      continue;
    }
    
    console.log(`  🔊 Sentence ${sentence.id}: ${sentence.english.substring(0, 50)}...`);
    
    // Generate audio for the sentence
    const success = await generateAudio(sentence.english, audioPath);
    
    if (success) {
      console.log(`     ✓ Generated: ${audioName}`);
    } else {
      console.log(`     ✗ Failed to generate (using Web Speech API fallback)`);
    }
    
    // Generate audio for keywords
    for (const keyword of sentence.keywords) {
      const keywordAudioName = `day-${dayNum}-sentence-${sentence.id}-word-${keyword.word.replace(/\s+/g, '-').toLowerCase()}.mp3`;
      const keywordAudioPath = path.join(AUDIO_DIR, keywordAudioName);
      
      if (fs.existsSync(keywordAudioPath)) {
        continue;
      }
      
      console.log(`     🔤 Keyword: "${keyword.word}"`);
      const keywordSuccess = await generateAudio(keyword.word, keywordAudioPath);
      
      if (keywordSuccess) {
        console.log(`       ✓ Generated: ${keywordAudioName}`);
      }
    }
  }
}

async function main() {
  for (const dataFile of dataFiles) {
    const dayData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, dataFile), 'utf-8'));
    await processDay(dayData);
    console.log('');
  }
  
  console.log('\n✅ Audio generation complete!');
  console.log('\nNote: This script requires edge-tts to be installed:');
  console.log('  pip install edge-tts');
  console.log('\nIf edge-tts is not available, the app will use Web Speech API as fallback.');
  console.log('\nGenerated audio files are saved to: public/audio/');
}

main().catch(console.error);
