#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
// remove core
import { YashInvokeModelsStack } from '../lib/yash-invoke-models-stack';

const app = new cdk.App();
new YashInvokeModelsStack(app, 'YashInvokeModelsStack', {
// aws env
   env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },

 
});
