import React from 'react';
import Playground from '../components/playground/Playground';

export default function PlaygroundPage({ code, previewCode, onCodeChange, onPreviewChange, onNotify }) {
  return (
    <main className="mx-auto max-w-[1440px] w-full flex-1 px-5 py-10 sm:px-8 lg:px-14 xl:px-16">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-violet-600">A LITTLE SPACE TO EXPERIMENT</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Code. Run. Create.</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
        Write HTML, add your CSS and JavaScript, and see your ideas come to life.
        Run your code with Ctrl + Enter.
      </p>
      <Playground code={code} previewCode={previewCode} onCodeChange={onCodeChange} onPreviewChange={onPreviewChange} onNotify={onNotify} />
    </main>
  );
}
