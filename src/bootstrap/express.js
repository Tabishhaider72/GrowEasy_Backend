/**
 * Configures Express application with security and parsing middlewares.
 * @module bootstrap/express
 */
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';

/**
 * Bootstraps standard Express middlewares.
 * @param {import('express').Application} app - The Express application instance.
 */
export function bootstrapExpress(app) {
  app.use(helmet());
  app.use(cors());
  app.use(compression());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
}
