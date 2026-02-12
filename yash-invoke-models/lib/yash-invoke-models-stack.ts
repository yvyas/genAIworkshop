import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda'
import * as iam from 'aws-cdk-lib/aws-iam'
import * as apigateway from 'aws-cdk-lib/aws-apigateway'
import * as path from 'path'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';

export class YashInvokeModelsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //Defining Lambda Funtion
    const yashinvokeLambda = new NodejsFunction(this, 'yashinvokeLambda', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'handler',
      //code: lambda.Code.fromAsset(path.join(__dirname,'../lambda')),
      entry: path.join(__dirname,'../lambda/index.ts'),
      timeout: cdk.Duration.seconds(30),
      memorySize: 256,
    });

    // IAM policy for Data Plan 

    yashinvokeLambda.addToRolePolicy(
          new iam.PolicyStatement({ 
            actions : [
              'bedrock:InvokeModel',
              'bedrock:InvokeModelWithResponseStream'
            ],
            resources: ['*'],
          })
      );

      // API Gateway
    const api = new apigateway.RestApi(this, 'YashBedrockModelApi', {
      restApiName: 'YashBedrock Model Listing API',
      deployOptions: {
        stageName: 'prod',
      },
     });
    
     // Invoke Response 

     const yashinvokeResource = api.root.addResource('invoke');

     yashinvokeResource.addMethod (
      'POST',
      new apigateway.LambdaIntegration(yashinvokeLambda)
     );

     //output section 
     new cdk.CfnOutput(this, 'yashInvokeUrl', {
      value: `${api.url}invoke`,
    });

  }
}
