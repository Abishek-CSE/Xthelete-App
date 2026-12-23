import React from 'react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[75vh] items-center bg-chalk pt-24 text-ink">
      <Container className="text-center">
        <p className="font-serif text-[8rem] italic leading-none text-track sm:text-[11rem]">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-5xl">Out of bounds.</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted sm:text-base">
          That page isn’t on the court. Head back home or browse active tournaments.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary" size="lg">
            Back Home
          </Button>
          <Button to="/tournaments" variant="outline" size="lg">
            Browse Tournaments
          </Button>
        </div>
      </Container>
    </section>
  );
}
